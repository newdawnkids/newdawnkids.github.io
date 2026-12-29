import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const load = (file, name) =>
  vm.runInNewContext(readFileSync(file, "utf8") + `\n;${name}`, { window: {}, module: {} });
const q = (s) => "'" + String(s).replaceAll("'", "''") + "'";

const all = [
  ...load("site/experiments-data.js", "EXPERIMENTS").map((d) => ["experiment", d]),
  ...load("site/library-data.js", "RESOURCES").map((d) => ["printable", d])
];
const sql = ["ALTER TABLE content_items ADD COLUMN IF NOT EXISTS details JSONB;"];
for (const [kind, d] of all)
  sql.push(`UPDATE content_items SET details = ${q(JSON.stringify(d))}::jsonb WHERE kind = '${kind}' AND title = ${q(d.title)};`);
writeFileSync("db/migrations/005_details.sql", sql.join("\n") + "\n");
console.log(`Wrote ${all.length} updates`);
