/** Writes docs/SCHEMA.md from lib/db/schema.ts. Run: npm run docs:schema */
import { writeFileSync, readFileSync } from "node:fs";
import { getTableConfig, PgTable } from "drizzle-orm/pg-core";
import * as schema from "./db/schema";

const src = readFileSync(new URL("./db/schema.ts", import.meta.url), "utf8");
/** The line comment or /** *\/ comment just above `export const <name> = pgTable(`. */
function docFor(name: string) {
  const i = src.indexOf(`export const ${name} = pgTable(`);
  if (i < 0) return "";
  const before = src.slice(0, i).trimEnd().split("\n").reverse();
  const out: string[] = [];
  for (const l of before) {
    const t = l.trim();
    if (t.startsWith("//")) out.unshift(t.replace(/^\/\/\s?/, ""));
    else if (t.startsWith("*") || t.startsWith("/**")) out.unshift(t.replace(/^\/?\*+\/?\s?/, "").replace(/\*\/$/, ""));
    else break;
  }
  return out.filter((x) => x && !/^-+/.test(x) && !/^[-=]{3,}/.test(x)).join(" ").replace(/-{3,}.*?-{3,}/g, "").trim();
}

const tables = Object.entries(schema).filter(([, v]) => v instanceof PgTable) as [string, PgTable][];
const lines = [
  "# Database schema",
  "",
  `Generated from \`lib/db/schema.ts\` by \`npm run docs:schema\` on ${new Date().toISOString().slice(0, 10)}. Don't edit by hand.`,
  "",
  `${tables.length} tables in Neon Postgres. Changes to the live database are additive only (new tables, columns and indexes); see [BACKUP.md](BACKUP.md).`,
  "",
  "## Tables",
  "",
  ...tables.map(([, t]) => `- [\`${getTableConfig(t).name}\`](#${getTableConfig(t).name.replace(/_/g, "_")})`),
  "",
];
for (const [key, t] of tables) {
  const c = getTableConfig(t);
  lines.push(`## ${c.name}`, "");
  const d = docFor(key);
  if (d) lines.push(d, "");
  lines.push("| Column | Type | Null | Default | References |", "|---|---|---|---|---|");
  for (const col of c.columns) {
    const fk = c.foreignKeys.find((f) => f.reference().columns.some((x) => x.name === col.name));
    const ref = fk ? `${getTableConfig(fk.reference().foreignTable).name}.${fk.reference().foreignColumns[0]!.name}${fk.onDelete ? ` (on delete ${fk.onDelete})` : ""}` : "";
    const def = col.hasDefault ? (col.default !== undefined ? (typeof col.default === "object" ? "expression" : String(col.default)) : "auto") : "";
    lines.push(`| \`${col.name}\`${col.primary ? " (PK)" : ""} | ${col.getSQLType()} | ${col.notNull ? "no" : "yes"} | ${def} | ${ref} |`);
  }
  const idx = c.indexes.map((i) => `\`${i.config.name}\`${i.config.unique ? " (unique)" : ""}: ${i.config.columns.map((x) => ("name" in x ? x.name : "expr")).join(", ")}`);
  if (idx.length) lines.push("", `Indexes: ${idx.join("; ")}`);
  lines.push("");
}
writeFileSync(new URL("../docs/SCHEMA.md", import.meta.url), lines.join("\n"));
console.log(`docs/SCHEMA.md: ${tables.length} tables`);
