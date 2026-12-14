// Rewrites the deploy-specific exports in js/config.js from environment variables.
// Usage: node scripts/build-config.mjs [path-to-config.js]
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = process.argv[2] ?? join(root, "js", "config.js");

const ref = process.env.SUPABASE_PROJECT_REF ?? "";
const values = {
  SUPABASE_URL: process.env.SUPABASE_URL ?? (ref ? `https://${ref}.supabase.co` : ""),
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY ?? "",
  SCHEDULE_EDIT_URL: process.env.SCHEDULE_EDIT_URL ?? "",
};

let src = readFileSync(file, "utf8");
for (const [name, value] of Object.entries(values)) {
  const re = new RegExp(`^export const ${name} = .*;$`, "m");
  if (!re.test(src)) throw new Error(`${name} not found in ${file}`);
  src = src.replace(re, () => `export const ${name} = ${JSON.stringify(value)};`);
}
writeFileSync(file, src);
