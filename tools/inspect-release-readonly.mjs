import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  assertPublicKey,
  permissionDenied,
} from "../apps/web/scripts/cloud-check-utils.mjs";
const require = createRequire(
  new URL("../apps/web/package.json", import.meta.url),
);
const { createClient } = require("@supabase/supabase-js");
const root = resolve(import.meta.dirname, "..");
for (const filename of [".env.local", ".env.cloud.local"]) {
  if (!existsSync(resolve(root, "apps/web", filename))) continue;
  for (const raw of readFileSync(
    resolve(root, "apps/web", filename),
    "utf8",
  ).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const at = line.indexOf("=");
    if (at < 1) continue;
    const key = line.slice(0, at).trim();
    let value = line.slice(at + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    )
      value = value.slice(1, -1);
    if (!(key in process.env)) process.env[key] = value;
  }
}
const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const key =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
assertPublicKey(key);
const password = process.env.QA_SEED_PASSWORD,
  domain = process.env.QA_EMAIL_DOMAIN || "example.com";
const clients = {},
  ids = {};
const result = {
  mode: "read-only-business-data",
  checkedAt: new Date().toISOString(),
  sourceSha: /^[a-f0-9]{40}$/i.test(process.env.EVIDENCE_SOURCE_SHA || "")
    ? process.env.EVIDENCE_SOURCE_SHA
    : null,
  dataChecks: {},
  storage: {},
  realtime: {},
};
try {
  for (const [role, name] of [
    ["a", "patient.a"],
    ["b", "patient.b"],
    ["doctor", "doctor"],
    ["admin", "admin"],
  ]) {
    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const signed = await client.auth.signInWithPassword({
      email: "qa." + name + "@" + domain,
      password,
    });
    if (signed.error) throw Error("QA Auth unavailable for " + role);
    clients[role] = client;
    ids[role] = signed.data.user.id;
  }
  const ownerResults = await Promise.all(
    ["a", "b"].map((role) =>
      clients[role]
        .from("portal_entries")
        .select("id,kind,owner_id,data")
        .eq("owner_id", ids[role])
        .in("kind", ["family", "medicine", "dose"]),
    ),
  );
  if (ownerResults.some((x) => x.error))
    throw Error("QA owner-scoped data read failed");
  const rows = { data: ownerResults.flatMap((x) => x.data || []) };
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  function valid(value) {
    return (
      typeof value === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      value >= "0001-01-01" &&
      value <= today &&
      !Number.isNaN(Date.parse(value + "T00:00:00Z")) &&
      new Date(value + "T00:00:00Z").toISOString().slice(0, 10) === value
    );
  }
  const entries = rows.data || [],
    meds = new Set(
      entries
        .filter((x) => x.kind === "medicine")
        .map((x) => x.owner_id + ":" + x.id),
    );
  result.dataChecks = {
    scope:
      "Read separately as patient A/B owners under RLS; actual returned rows, not admin visibility or estimated counts",
    rows: entries.length,
    invalidFamilyDates: entries.filter(
      (x) => x.kind === "family" && !valid(x.data.birthDate),
    ).length,
    invalidDoseDates: entries.filter(
      (x) => x.kind === "dose" && !valid(x.data.date),
    ).length,
    orphanDoses: entries.filter(
      (x) =>
        x.kind === "dose" && !meds.has(x.owner_id + ":" + x.data.medicineId),
    ).length,
  };
  if (
    result.dataChecks.invalidFamilyDates ||
    result.dataChecks.invalidDoseDates ||
    result.dataChecks.orphanDoses
  )
    throw Error("QA data integrity finding");

  const requests = await clients.admin
    .from("portal_requests")
    .select("status,appointment_date,doctor_id")
    .in("owner_id", [ids.a, ids.b]);
  if (requests.error) throw Error("QA request read failed");
  const qaRequests = requests.data || [];
  result.qaCalendar = {
    todayVietnam: today,
    qaRequestsRead: qaRequests.length,
    confirmedToday: qaRequests.filter(
      (x) => x.status === "confirmed" && x.appointment_date === today,
    ).length,
    confirmedFuture: qaRequests.filter(
      (x) => x.status === "confirmed" && x.appointment_date > today,
    ).length,
    confirmedPast: qaRequests.filter(
      (x) => x.status === "confirmed" && x.appointment_date < today,
    ).length,
    note: "Existing QA owners only; no request created, moved, checked in or cancelled. Counts do not certify scenario execution.",
  };
  const lab = await clients.doctor
    .from("portal_entries")
    .select("id,data")
    .eq("kind", "lab")
    .eq("owner_id", ids.a);
  if (lab.error) throw Error("QA lab read failed");
  const target = lab.data.find(
    (x) =>
      typeof x.data.filePath === "string" &&
      x.data.filePath.startsWith(ids.doctor + "/"),
  );
  if (target) {
    const signed = await clients.doctor.storage
      .from("medical-documents")
      .createSignedUrl(target.data.filePath, 60);
    if (signed.error || !signed.data?.signedUrl)
      throw Error("Authorized QA signed URL failed");
    const response = await fetch(signed.data.signedUrl);
    if (!response.ok) throw Error("Authorized QA private download failed");
    await response.arrayBuffer();
    const owner = await clients.a.storage
      .from("medical-documents")
      .createSignedUrl(target.data.filePath, 60);
    if (owner.error || !owner.data?.signedUrl)
      throw Error("Owner QA signed URL failed");
    const ownerResponse = await fetch(owner.data.signedUrl);
    if (!ownerResponse.ok) throw Error("Owner QA download failed");
    await ownerResponse.arrayBuffer();
    const denied = await clients.b.storage
      .from("medical-documents")
      .createSignedUrl(target.data.filePath, 60);
    const hidden =
      denied.error &&
      /object not found/i.test(denied.error.message || "") &&
      ["400", "404"].includes(
        String(denied.error.statusCode ?? denied.error.status),
      );
    if (
      denied.data?.signedUrl ||
      !denied.error ||
      (!permissionDenied(denied.error) && !hidden)
    )
      throw Error("Cross-owner Storage check did not establish denial");
    result.storage = {
      authorizedExistingQaDownload: "pass",
      patientOwnerDownload: "pass",
      unrelatedPatientDenied: "pass",
      newFilesWritten: 0,
    };
  } else
    result.storage = {
      status: "NOT_RUN",
      reason: "No linked existing QA object available for positive control",
      newFilesWritten: 0,
    };
  const channel = clients.a
    .channel("pr19-review-" + crypto.randomUUID())
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "portal_entries",
        filter: "owner_id=eq." + ids.a,
      },
      () => {},
    );
  try {
    await new Promise((accept, reject) => {
      const timer = setTimeout(
        () => reject(Error("subscription timeout")),
        12000,
      );
      channel.subscribe((status) => {
        if (status === "SUBSCRIBED") {
          clearTimeout(timer);
          accept();
        } else if (["CHANNEL_ERROR", "TIMED_OUT"].includes(status)) {
          clearTimeout(timer);
          reject(Error(status));
        }
      });
    });
    result.realtime = {
      subscription: "SUBSCRIBED",
      eventDelivery: "NOT_RETESTED - no business mutation performed",
    };
  } catch (e) {
    result.realtime = {
      subscription: "unavailable",
      detail: String(e.message),
      eventDelivery: "NOT_RETESTED",
    };
  } finally {
    await clients.a.removeChannel(channel);
  }
  result.passed =
    result.dataChecks.rows > 0 &&
    result.storage.authorizedExistingQaDownload === "pass" &&
    result.realtime.subscription === "SUBSCRIBED";
} catch (e) {
  result.passed = false;
  result.error = "HOSTED_READONLY_CHECK_FAILED";
} finally {
  await Promise.all(
    Object.values(clients).map((c) => c.auth.signOut({ scope: "local" })),
  );
}

console.log(JSON.stringify(result));
process.exit(result.passed ? 0 : 1);
