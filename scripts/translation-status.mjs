import { upstream } from "./upstream.mjs";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync, gunzipSync } from "node:zlib";

const SCRIPT = fileURLToPath(import.meta.url);
const TRANSLATION = resolve(dirname(SCRIPT), "..");
const SOURCE = upstream(TRANSLATION);
const MANIFEST = join(TRANSLATION, "translation-version.json");
const SNAPSHOT = join(TRANSLATION, "translation-source.json.gz");
const SCRIPTS = ["scripts/generate-pstack-harness-trees.mjs", "scripts/check-pstack-docs.mjs"];

export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

// 文本统一换行后比较，避免 Git 的 Windows 换行转换被误报为上游修改。
export function canonical(bytes) {
  if (bytes.includes(0)) return bytes;
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return Buffer.from(text.replace(/\r\n/g, "\n"));
  } catch {
    return bytes;
  }
}

function walk(root, relative) {
  const path = join(root, relative);
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const name = `${relative}/${entry.name}`;
    if (entry.name === "node_modules" || entry.name === ".DS_Store") return [];
    if (entry.isDirectory()) return walk(root, name);
    if (!entry.isFile()) throw new Error(`不支持符号链接或特殊文件：${name}`);
    return [name];
  });
}

export function inventory(root) {
  if (!existsSync(join(root, "pstack/plugin.json"))) throw new Error(`找不到原版插件：${root}`);
  return [...walk(root, "pstack"), ...SCRIPTS.filter((path) => existsSync(join(root, path)))].sort();
}

function hashFile(root, path) {
  return existsSync(join(root, path)) ? sha256(canonical(readFileSync(join(root, path)))) : null;
}

export function compare(source, translation, baseline) {
  const current = new Set(inventory(source));
  const changes = [];
  for (const path of [...new Set([...current, ...Object.keys(baseline.files)])].sort()) {
    const previous = baseline.files[path];
    const sourceHash = current.has(path) ? hashFile(source, path) : null;
    const translationHash = hashFile(translation, path);
    const sourceStatus = !previous ? "added" : !sourceHash ? "deleted" : sourceHash !== previous.sourceSha256 ? "modified" : "unchanged";
    const translationStatus = !translationHash ? "missing" : !previous ? "unrecorded" : translationHash !== previous.translationSha256 ? "modified" : "unchanged";
    if (sourceStatus !== "unchanged" || translationStatus !== "unchanged") {
      changes.push({ path, sourceStatus, translationStatus });
    }
  }
  const generated = new Set(walk(translation, "harness/pstack"));
  const generatedChanges = [...new Set([...generated, ...Object.keys(baseline.generated)])].sort()
    .filter((path) => hashFile(translation, path) !== (baseline.generated[path] ?? null));
  const translationExtras = inventory(translation).filter((path) => !current.has(path) && !baseline.files[path]);
  return { changes, generatedChanges, translationExtras };
}

function git(...args) {
  return execFileSync("git", ["-C", SOURCE, ...args], { encoding: "utf8" }).trim();
}

function readBaseline() {
  if (!existsSync(MANIFEST)) throw new Error("还没有版本记录。完成翻译并检查后运行 record --reviewed。");
  const baseline = JSON.parse(readFileSync(MANIFEST, "utf8"));
  if (baseline.schemaVersion !== 1) throw new Error("不支持的版本记录格式。");
  if (!existsSync(SNAPSHOT) || sha256(readFileSync(SNAPSHOT)) !== baseline.snapshotSha256) {
    throw new Error("源文件快照缺失或校验失败，请恢复匹配版本的记录与快照。");
  }
  return baseline;
}

function record(args) {
  if (args.join(" ") !== "--reviewed") throw new Error("请先审查全部待更新文件，确认完成后运行 record --reviewed。此命令不会翻译内容。");
  const paths = inventory(SOURCE);
  for (const path of ["pstack/plugin.json", "pstack/.cursor-plugin/plugin.json"]) {
    const original = JSON.parse(readFileSync(join(SOURCE, path), "utf8"));
    const translated = JSON.parse(readFileSync(join(TRANSLATION, path), "utf8"));
    if (original.version !== translated.version) throw new Error(`插件版本未同步：${path}`);
  }
  const dirty = git("status", "--porcelain", "--untracked-files=all", "--", "pstack", ...SCRIPTS);
  if (dirty) throw new Error("原版目录有未提交改动，无法记录明确的上游版本。请先确定并提交或还原原版改动。\n" + dirty);
  const extra = inventory(TRANSLATION).filter((path) => !paths.includes(path));
  if (extra.length) throw new Error("中文副本仍有原版不存在的文件，请先审查删除项：\n" + extra.join("\n"));
  for (const script of SCRIPTS) {
    execFileSync(process.execPath, [join(TRANSLATION, script), ...(script.includes("generate-") ? ["--check"] : [])], { stdio: "inherit" });
  }
  const files = {};
  const snapshots = {};
  for (const path of paths) {
    const source = canonical(readFileSync(join(SOURCE, path)));
    const translationSha256 = hashFile(TRANSLATION, path);
    if (!translationSha256) throw new Error(`中文副本缺少文件：${path}`);
    files[path] = { sourceSha256: sha256(source), translationSha256 };
    snapshots[path] = source.toString("base64");
  }
  const generated = Object.fromEntries(walk(TRANSLATION, "harness/pstack").sort().map((path) => [path, hashFile(TRANSLATION, path)]));
  const snapshotBytes = gzipSync(Buffer.from(JSON.stringify(snapshots)));
  const version = JSON.parse(readFileSync(join(SOURCE, "pstack/plugin.json"), "utf8")).version;
  const manifest = {
    schemaVersion: 1,
    upstreamRepository: "https://github.com/cursor/plugins",
    upstreamCommit: git("rev-parse", "HEAD"),
    upstreamPluginVersion: version,
    recordedAt: new Date().toISOString(),
    hashAlgorithm: "SHA-256; UTF-8 text CRLF normalized to LF",
    sourceScope: ["pstack/", ...SCRIPTS],
    generatedScope: "harness/pstack/",
    snapshotFile: "translation-source.json.gz",
    snapshotSha256: sha256(snapshotBytes),
    files,
    generated,
  };
  writeFileSync(SNAPSHOT, snapshotBytes);
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`已记录 pstack ${version}，提交 ${manifest.upstreamCommit}，${paths.length} 个源文件。`);
}

function diff(path) {
  const baseline = readBaseline();
  const bytes = readFileSync(SNAPSHOT);
  if (sha256(bytes) !== baseline.snapshotSha256) throw new Error("源文件快照校验失败，请恢复匹配版本的记录与快照。");
  const snapshots = JSON.parse(gunzipSync(bytes));
  if (!Object.hasOwn(snapshots, path) && !inventory(SOURCE).includes(path)) throw new Error("文件不在跟踪范围内，请使用 check 输出的相对路径。");
  const temp = mkdtempSync(join(tmpdir(), "pstack-translation-diff-"));
  const before = join(temp, "before");
  const after = join(temp, "after");
  writeFileSync(before, Object.hasOwn(snapshots, path) ? Buffer.from(snapshots[path], "base64") : Buffer.alloc(0));
  writeFileSync(after, existsSync(join(SOURCE, path)) ? canonical(readFileSync(join(SOURCE, path))) : Buffer.alloc(0));
  console.log(`原版差异：${path}`);
  const result = spawnSync("git", ["-c", "core.autocrlf=false", "diff", "--no-index", "--no-ext-diff", "--no-color", "--", before, after], { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0 && result.status !== 1) throw new Error("无法生成差异。");
}

function main([command = "check", ...args]) {
  if (command === "record") return record(args);
  if (command === "diff" && args.length === 1) return diff(args[0]);
  if (command !== "check" || (args.length && args.join(" ") !== "--json")) {
    throw new Error("用法：translation-status.mjs check [--json] | diff <相对路径> | record --reviewed");
  }
  const baseline = readBaseline();
  const result = compare(SOURCE, TRANSLATION, baseline);
  const currentVersion = JSON.parse(readFileSync(join(SOURCE, "pstack/plugin.json"), "utf8")).version;
  const report = {
    baselineVersion: baseline.upstreamPluginVersion,
    baselineCommit: baseline.upstreamCommit,
    currentVersion,
    currentCommit: git("rev-parse", "HEAD"),
    ...result,
  };
  if (args.includes("--json")) console.log(JSON.stringify(report, null, 2));
  else {
    console.log(`翻译基线：${report.baselineVersion} / ${report.baselineCommit}`);
    console.log(`当前原版：${report.currentVersion} / ${report.currentCommit}`);
    for (const item of result.changes) console.log(`${item.sourceStatus.padEnd(9)} 中文=${item.translationStatus.padEnd(10)} ${item.path}`);
    for (const path of result.generatedChanges) console.log(`生成副本已变化或缺失：${path}`);
    for (const path of result.translationExtras) console.log(`中文副本额外文件：${path}`);
    console.log(`待核对源文件 ${result.changes.length}；生成文件 ${result.generatedChanges.length}；额外文件 ${result.translationExtras.length}。`);
    if (!result.changes.length && !result.generatedChanges.length && !result.translationExtras.length) console.log("跟踪范围内与已确认翻译基线一致，无需重复翻译。");
  }
  if (result.changes.length || result.generatedChanges.length || result.translationExtras.length) process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === SCRIPT) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 2; }
}
