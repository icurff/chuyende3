import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
import { resolve, relative, isAbsolute } from "node:path";
import { assertPublicKey } from "../apps/web/scripts/cloud-check-utils.mjs";
const require = createRequire(
  new URL("../apps/web/package.json", import.meta.url),
);
const { createClient } = require("@supabase/supabase-js");
const root = resolve(import.meta.dirname, ".."),
  args = process.argv.slice(2);
if (args.length !== 3 || args[1] !== "--confirm-run-id")
  throw Error("manifest --confirm-run-id <exact ID> required");
const path = resolve(args[0]),
  rel = relative(resolve(root, "local-only"), path);
if (rel.startsWith("..") || isAbsolute(rel))
  throw Error("Manifest outside local-only");
const m = JSON.parse(readFileSync(path, "utf8"));
if (
  m.runId !== args[2] ||
  !/^QA-RELEASE-[A-Za-z0-9-]+$/.test(m.runId) ||
  m.projectRef !== "dqtmyvhmziiqctrqgtmg" ||
  m.origin !== "https://chuyende3.vercel.app"
)
  throw Error("Manifest scope mismatch");
if (
  !Array.isArray(m.files) ||
  m.files.some(
    (f) =>
      f.bucket !== "medical-documents" ||
      f.actor !== "doctor" ||
      f.path !== m.actors.doctor + "/" + m.runId + ".png",
  )
)
  throw Error("File scope mismatch");
for (const f of [".env.local", ".env.cloud.local"]) {
  const file = resolve(root, "apps/web", f);
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const x = line.trim().match(/^([A-Z0-9_]+)=(.*)$/);
    if (x && !(x[1] in process.env))
      process.env[x[1]] = x[2].trim().replace(/^(['"])(.*)\1$/, "$2");
  }
}
const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  key =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if (new URL(url).hostname !== "dqtmyvhmziiqctrqgtmg.supabase.co")
  throw Error("Wrong project");
assertPublicKey(key);
const client = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});
try {
  const signed = await client.auth.signInWithPassword({
    email:
      "qa.doctor@" +
      (process.env.QA_EMAIL_DOMAIN || "example.com").replace(/^@/, ""),
    password: process.env.QA_SEED_PASSWORD,
  });
  if (signed.error || signed.data.user?.id !== m.actors.doctor)
    throw Error("Cleanup actor mismatch");
  for (const f of m.files) {
    const removed = await client.storage.from(f.bucket).remove([f.path]);
    if (removed.error)
      throw Error("Scoped file remove failed; remove lab entry first");
    const result = await client.storage
      .from(f.bucket)
      .list(m.actors.doctor, { search: m.runId + ".png" });
    if (result.error || result.data.some((x) => x.name === m.runId + ".png"))
      throw Error("File cleanup not verified");
  }
  console.log(JSON.stringify({ cleanup: "PASS", filesRemaining: 0 }));
} finally {
  await client.auth.signOut({ scope: "local" });
  client.realtime.disconnect();
}
