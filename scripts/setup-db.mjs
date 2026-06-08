import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, "../.env.local");
const env = readFileSync(envPath, "utf8");
const DATABASE_URL = env.match(/DATABASE_URL=(.+)/)?.[1]?.trim();
if (!DATABASE_URL) throw new Error("DATABASE_URL not found in .env.local");

const host = new URL(DATABASE_URL).hostname;

async function sql(query, params = []) {
  const res = await fetch(`https://${host}/sql`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Neon-Connection-String": DATABASE_URL },
    body: JSON.stringify({ query, params }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));
  return data;
}

async function main() {
  console.log("Pushing schema...");
  const initSql = readFileSync(resolve(__dirname, "../drizzle/init.sql"), "utf8");
  const statements = initSql.split(";").map((s) => s.trim()).filter((s) => s && !s.startsWith("--"));
  for (const stmt of statements) {
    try {
      await sql(stmt);
      console.log("OK:", stmt.slice(0, 60) + "...");
    } catch (e) {
      if (String(e).includes("already exists")) console.log("Skip (exists):", stmt.slice(0, 40));
      else console.error("Error:", e.message, stmt.slice(0, 80));
    }
  }

  console.log("Seeding admin password...");
  const { default: bcrypt } = await import("bcryptjs");
  const hash = await bcrypt.hash("EdUHubcg5138", 12);
  await sql(
    `INSERT INTO admins (username, password_hash) VALUES ($1, $2) ON CONFLICT (username) DO UPDATE SET password_hash = $2`,
    ["eduhubcg40", hash]
  );
  console.log("Done! Admin: eduhubcg40 / EdUHubcg5138");
}

main().catch((e) => { console.error(e); process.exit(1); });
