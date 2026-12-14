import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, relative } from "node:path";
import { test } from "node:test";
import { canonical, sha256, inventory, compare } from "./translation-status.mjs";

import { upstream } from "./upstream.mjs";

test("定位嵌套、平级和指定路径的原版", (t) => {
  const { source, translation, write } = fixture(t);
  assert.equal(upstream(translation, ""), resolve(translation, ".."));
  const sibling = resolve(translation, "../plugins");
  write(sibling, "pstack/plugin.json", "{}");
  assert.equal(upstream(translation, ""), sibling);
  assert.equal(upstream(translation, source), source);
});

function fixture(t) {
  const tempRoot = resolve(tmpdir());
  const dir = mkdtempSync(join(tempRoot, "pstack-translation-test-"));
  t.after(() => {
    const path = resolve(dir);
    assert.ok(relative(tempRoot, path).startsWith("pstack-translation-test-"));
    rmSync(path, { recursive: true });
  });
  const source = join(dir, "source");
  const translation = join(dir, "translation");
  const write = (root, path, text) => {
    mkdirSync(join(root, path, ".."), { recursive: true });
    writeFileSync(join(root, path), text);
  };
  write(source, "pstack/plugin.json", '{"version":"1.0.0"}\n');
  write(translation, "pstack/plugin.json", '{"version":"1.0.0"}\n');
  write(source, "pstack/README.md", "# Readme\n\nOriginal.\n");
  write(translation, "pstack/README.md", "# 说明\n\n中文。\n");
  write(translation, "harness/pstack/README.md", "生成的中文说明\n");
  const hash = (root, path) => sha256(canonical(readFileSync(join(root, path))));
  const baseline = {
    files: Object.fromEntries(inventory(source).map((path) => [path, { sourceSha256: hash(source, path), translationSha256: hash(translation, path) }])),
    generated: { "harness/pstack/README.md": hash(translation, "harness/pstack/README.md") },
  };
  return { source, translation, write, baseline };
}

test("换行转换不触发重复翻译，二进制内容仍逐字节比较", (t) => {
  const { source, translation, write, baseline } = fixture(t);
  write(source, "pstack/README.md", "# Readme\r\n\r\nOriginal.\r\n");
  assert.deepEqual(compare(source, translation, baseline), { changes: [], generatedChanges: [], translationExtras: [] });
  const bytes = Buffer.from([0, 13, 10, 255]);
  assert.deepEqual(canonical(bytes), bytes);
});

test("即使版本号未变，也能识别原文修改及尚未更新的译文", (t) => {
  const { source, translation, write, baseline } = fixture(t);
  write(source, "pstack/README.md", "# Readme\n\nNew rule.\n");
  assert.deepEqual(compare(source, translation, baseline).changes, [
    { path: "pstack/README.md", sourceStatus: "modified", translationStatus: "unchanged" },
  ]);
});

test("识别新增、删除文件及中文副本遗漏", (t) => {
  const { source, translation, write, baseline } = fixture(t);
  rmSync(join(source, "pstack/README.md"));
  write(source, "pstack/new.md", "New document");
  assert.deepEqual(compare(source, translation, baseline).changes, [
    { path: "pstack/README.md", sourceStatus: "deleted", translationStatus: "unchanged" },
    { path: "pstack/new.md", sourceStatus: "added", translationStatus: "missing" },
  ]);
});

test("单独报告译文改动、额外文件及生成副本丢失", (t) => {
  const { source, translation, write, baseline } = fixture(t);
  write(translation, "pstack/README.md", "修订的中文\n");
  write(translation, "pstack/extra.md", "额外文件\n");
  rmSync(join(translation, "harness/pstack/README.md"));
  assert.deepEqual(compare(source, translation, baseline), {
    changes: [{ path: "pstack/README.md", sourceStatus: "unchanged", translationStatus: "modified" }],
    generatedChanges: ["harness/pstack/README.md"],
    translationExtras: ["pstack/extra.md"],
  });
});
