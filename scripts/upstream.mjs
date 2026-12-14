import { existsSync } from "node:fs";
import { resolve } from "node:path";

export function upstream(root, override = process.env.PSTACK_UPSTREAM) {
  if (override) return resolve(override);
  const sibling = resolve(root, "../plugins");
  return existsSync(resolve(sibling, "pstack/plugin.json")) ? sibling : resolve(root, "..");
}
