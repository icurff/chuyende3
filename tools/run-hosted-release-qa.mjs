import { createRequire } from "node:module";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { randomUUID } from "node:crypto";
import { checkBuildIdentity } from "../apps/web/scripts/check-build-identity.mjs";
import { assertPublicKey } from "../apps/web/scripts/cloud-check-utils.mjs";
const require = createRequire(
  new URL("../apps/web/package.json", import.meta.url),
);
const { createClient } = require("@supabase/supabase-js");
const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2),
  get = (flag) => args[args.indexOf(flag) + 1];
if (
  !args.includes("--allow-qa-writes") ||
  !args.includes("--origin") ||
  !args.includes("--sha")
)
  throw Error(
    "Explicit --allow-qa-writes --origin <selected-origin> --sha <full-sha> required",
  );
const origin = get("--origin"),
  sha = get("--sha");
if (origin !== "https://chuyende3.vercel.app")
  throw Error(
    "This runbook is authorized only for the selected project origin",
  );
for (const f of [".env.local", ".env.cloud.local"]) {
  const p = resolve(root, "apps/web", f);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.trim().match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !(m[1] in process.env))
      process.env[m[1]] = m[2].trim().replace(/^(['"])(.*)\1$/, "$2");
  }
}
const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const key =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if (new URL(url).hostname !== "dqtmyvhmziiqctrqgtmg.supabase.co")
  throw Error("Wrong QA project");
assertPublicKey(key);
const password = process.env.QA_SEED_PASSWORD,
  domain = (process.env.QA_EMAIL_DOMAIN || "example.com").replace(/^@/, "");
const runId =
  "QA-RELEASE-" +
  new Date().toISOString().replace(/[-:.]/g, "") +
  "-" +
  randomUUID().slice(0, 8);
const folder = resolve(root, "local-only/remaining-release", runId);
mkdirSync(folder, { recursive: true });
const manifest = {
  runId,
  projectRef: "dqtmyvhmziiqctrqgtmg",
  origin,
  sha,
  startedAt: new Date().toISOString(),
  actors: {},
  requests: [],
  submissions: [],
  operations: [],
  entries: [],
  files: [],
  cleanup: "PENDING",
};
const report = {
  runId,
  mode: "AGENT_TECHNICAL_QA_NOT_HUMAN_UAT",
  origin,
  sha,
  startedAt: manifest.startedAt,
  checks: [],
  cleanup: "PENDING",
  limitations: [
    "No human UAT, recovery email or acceptance signature",
    "Business test fixtures only; raw IDs remain local-only",
  ],
};
const clients = {},
  ids = {},
  channels = [];
let failure;
const save = () =>
  writeFileSync(
    resolve(folder, "manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
const check = (code, condition) => {
  report.checks.push({ code, status: condition ? "PASS" : "FAIL" });
  if (!condition) throw Error(code);
};
const rpc = async (role, name, args) => {
  const r = await clients[role].rpc(name, args);
  if (r.error) throw Error(name + " [" + (r.error.code || "API_ERROR") + "]");
  return r.data;
};
const cmd = async (role, data) => {
  const operationId = randomUUID();
  manifest.operations.push(operationId);
  save();
  return rpc(role, "portal_command", { command: { operationId, ...data } });
};
const entry = async (role, kind, data, existing, peerId) => {
  const id = existing?.id || randomUUID();
  if (!existing) {
    manifest.entries.push({
      id,
      kind,
      actor: role,
      ownerId: null,
      created: false,
    });
    save();
  }
  const out = await rpc(role, "portal_save_entry", {
    entity: {
      id,
      kind,
      data,
      revision: existing?.revision || 0,
      peerId: peerId || null,
    },
  });
  const item = manifest.entries.find((x) => x.id === id);
  if (item) {
    item.created = true;
    item.ownerId = out.ownerId;
    save();
  }
  return out;
};
const denial = async (code, role, name, args, pattern) => {
  const r = await clients[role].rpc(name, args);
  check(
    code,
    !!r.error &&
      ["P0001", "42501", "23505"].includes(r.error.code) &&
      pattern.test(r.error.message),
  );
};
const select = async (role, table, columns, field, value) => {
  const r = await clients[role].from(table).select(columns).eq(field, value);
  if (r.error) throw Error("READ_" + table);
  return r.data;
};
const getRequest = async (role, id) =>
  (await select(role, "portal_requests", "id,data", "id", id))[0]?.data;
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Ho_Chi_Minh",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
try {
  const identity = await checkBuildIdentity(origin, sha);
  check("BUILD_IDENTITY", identity.status === "PASS");
  report.identity = identity;
  for (const [role, name] of [
    ["a", "patient.a"],
    ["b", "patient.b"],
    ["staff", "reception"],
    ["doctor", "doctor"],
    ["admin", "admin"],
  ]) {
    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    clients[role] = client;
    const signed = await client.auth.signInWithPassword({
      email: "qa." + name + "@" + domain,
      password,
    });
    if (signed.error || !signed.data.user) throw Error("QA_LOGIN_" + role);
    ids[role] = signed.data.user.id;
    manifest.actors[role] = ids[role];
    save();
    const profile = await select(
      role,
      "portal_profiles",
      "role",
      "id",
      ids[role],
    );
    check(
      "AUTH_ROLE_" + role,
      profile[0]?.role ===
        {
          a: "patient",
          b: "patient",
          staff: "reception",
          doctor: "doctor",
          admin: "admin",
        }[role],
    );
  }
  const cat = await clients.admin.from("portal_catalog").select("id,kind,data");
  if (cat.error) throw Error("CATALOG");
  const doctor = cat.data.find(
    (x) =>
      x.kind === "doctor" &&
      x.data.userId === ids.doctor &&
      x.data.active !== false,
  );
  check("DOCTOR_LINK", !!doctor);
  const slots = ["13:30", "14:00", "14:30", "15:00", "15:30", "16:00"],
    available = [];
  for (const slot of slots) {
    if (
      await rpc("a", "portal_available", {
        doctor: doctor.id,
        day: today,
        slot,
      })
    )
      available.push(slot);
  }
  check("TODAY_HAS_TWO_VALID_SLOTS", available.length >= 2);
  report.appointmentDay = today;
  const family = await entry("a", "family", {
    name: runId + " family",
    relation: "KhÃ¡c",
    birthDate: "2000-01-01",
  });
  check("FAMILY_OWNER", family.ownerId === ids.a);
  check(
    "FAMILY_HIDDEN_OTHER_OWNER",
    (await select("b", "portal_entries", "id", "id", family.id)).length === 0,
  );
  const create = async (role, profile) => {
    const submissionId = randomUUID();
    manifest.submissions.push({ ownerId: ids[role], submissionId });
    save();
    const data = {
      type: "create",
      submissionId,
      input: {
        doctorId: doctor.id,
        date: today,
        requestedTime: available[0],
        contactName: runId,
        phone: "0000000000",
        patientName: runId + " " + role,
        patientProfileId: profile || undefined,
        note: runId + " synthetic QA only",
      },
    };
    const result = await cmd(role, data);
    manifest.requests.push({ id: result.id, ownerId: ids[role], submissionId });
    save();
    return { result, data };
  };
  const a = await create("a", family.id),
    b = await create("b");
  check(
    "PENDING_NOT_RESERVATION",
    a.result.status === "pending" &&
      b.result.status === "pending" &&
      !a.result.confirmedTime &&
      !b.result.confirmedTime,
  );
  const retry = await cmd("a", a.data);
  check(
    "IDEMPOTENT_SUBMISSION",
    retry.id === a.result.id && retry.revision === a.result.revision,
  );
  check(
    "BOOKING_OWNER_HIDDEN",
    (await select("b", "portal_requests", "id", "id", a.result.id)).length ===
      0,
  );
  await denial(
    "PATIENT_CANNOT_CONFIRM",
    "a",
    "portal_command",
    {
      command: {
        type: "confirm",
        id: a.result.id,
        revision: a.result.revision,
        operationId: randomUUID(),
      },
    },
    /authorization|staff/i,
  );
  const candidates = [
    { role: "a", result: a.result },
    { role: "b", result: b.result },
  ];
  const raced = await Promise.all(
    candidates.map(async (x) => {
      try {
        return {
          ok: true,
          role: x.role,
          value: await cmd("staff", {
            type: "confirm",
            id: x.result.id,
            revision: x.result.revision,
          }),
        };
      } catch {
        return { ok: false, role: x.role };
      }
    }),
  );
  check(
    "CONCURRENT_CONFIRM_ONE_WINNER",
    raced.filter((x) => x.ok).length === 1,
  );
  const won = raced.find((x) => x.ok),
    lost = raced.find((x) => !x.ok);
  const winner = won.value,
    owner = won.role,
    other = lost.role,
    loser = candidates.find((x) => x.role === other).result;
  check(
    "WINNER_SLOT",
    winner.status === "confirmed" && winner.confirmedTime === available[0],
  );
  const loserState = await getRequest(other, loser.id);
  check("LOSER_STILL_PENDING", loserState.status === "pending");
  const proposed = await cmd("staff", {
    type: "propose",
    id: loser.id,
    revision: loserState.revision,
    time: available[1],
    reason: runId,
  });
  const accepted = await cmd(other, {
    type: "respond",
    id: loser.id,
    revision: proposed.revision,
    proposalId: proposed.proposal.id,
    accept: true,
  });
  check(
    "ACCEPTED_NOT_CONFIRMED",
    accepted.status === "reschedule_accepted" && !accepted.confirmedTime,
  );
  await denial(
    "STALE_PROPOSAL_DENIED",
    other,
    "portal_command",
    {
      command: {
        type: "respond",
        id: loser.id,
        revision: accepted.revision,
        proposalId: "not-current",
        accept: false,
        operationId: randomUUID(),
      },
    },
    /proposal|state|conflict/i,
  );
  const confirmed = await cmd("staff", {
    type: "confirm",
    id: loser.id,
    revision: accepted.revision,
  });
  check(
    "PROPOSAL_CONFIRM_PRESERVES_REQUEST",
    confirmed.confirmedTime === available[1] &&
      confirmed.requestedTime === available[0],
  );
  const cancelled = await cmd(other, {
    type: "cancel",
    id: loser.id,
    revision: confirmed.revision,
    reason: runId + " cleanup flow",
  });
  check(
    "CANCEL_RELEASES_RESERVATION",
    cancelled.status === "cancelled" &&
      !cancelled.confirmedTime &&
      (await rpc("a", "portal_available", {
        doctor: doctor.id,
        day: today,
        slot: available[1],
      })),
  );
  const queue = await entry("staff", "checkin", {
    requestId: winner.id,
    date: today,
    queueNumber: 999,
    status: "completed",
  });
  check(
    "CHECKIN_SERVER_DERIVES_STATE",
    queue.data.status === "waiting" &&
      Number.isInteger(queue.data.queueNumber) &&
      queue.data.queueNumber !== 999,
  );
  await denial(
    "DUPLICATE_CHECKIN_DENIED",
    "staff",
    "portal_save_entry",
    {
      entity: {
        id: randomUUID(),
        kind: "checkin",
        revision: 0,
        data: { requestId: winner.id, date: today },
      },
    },
    /already|matching|duplicate/i,
  );
  const examining = await entry(
    "staff",
    "checkin",
    { ...queue.data, status: "examining" },
    queue,
  );
  check("QUEUE_EXAMINING", examining.data.status === "examining");
  const record = await entry("doctor", "record", {
    requestId: winner.id,
    title: runId,
    complaint: "Synthetic QA fixture, no real patient",
    assessment: "Technical test only",
    plan: "No medical use",
    prescription: "No real prescription",
  });
  check("RECORD_OWNER_DERIVED", record.ownerId === ids[owner]);
  const qAfter = await select(
    "staff",
    "portal_entries",
    "id,data",
    "id",
    queue.id,
  );
  check("RECORD_COMPLETES_QUEUE", qAfter[0]?.data.status === "completed");
  check(
    "PATIENT_READS_OWN_RECORD",
    (await select(owner, "portal_entries", "id", "id", record.id)).length === 1,
  );
  check(
    "RECEPTION_CANNOT_READ_RECORD",
    (await select("staff", "portal_entries", "id", "id", record.id)).length ===
      0,
  );
  check(
    "OTHER_PATIENT_CANNOT_READ_RECORD",
    (await select(other, "portal_entries", "id", "id", record.id)).length === 0,
  );
  await denial(
    "COMPLETED_APPOINTMENT_CANNOT_CANCEL",
    owner,
    "portal_command",
    {
      command: {
        type: "cancel",
        id: winner.id,
        revision: winner.revision,
        operationId: randomUUID(),
        reason: runId,
      },
    },
    /check|clinical|completed|cancel/i,
  );
  const filePath = ids.doctor + "/" + runId + ".png";
  manifest.files.push({
    bucket: "medical-documents",
    path: filePath,
    actor: "doctor",
    created: false,
  });
  save();
  const bytes = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a9mQAAAAASUVORK5CYII=",
    "base64",
  );
  const upload = await clients.doctor.storage
    .from("medical-documents")
    .upload(filePath, bytes, { contentType: "image/png", upsert: false });
  if (upload.error) throw Error("QA_UPLOAD");
  manifest.files[0].created = true;
  save();
  check("DOCTOR_UPLOAD_PRIVATE_FILE", true);
  const lab = await entry("doctor", "lab", {
    requestId: winner.id,
    title: runId + " result",
    type: "PNG",
    filePath,
  });
  check("LAB_OWNER_DERIVED", lab.ownerId === ids[owner]);
  const signed = await clients[owner].storage
    .from("medical-documents")
    .createSignedUrl(filePath, 60);
  if (signed.error || !signed.data?.signedUrl) throw Error("OWNER_SIGNED_URL");
  const downloaded = await fetch(signed.data.signedUrl);
  check("OWNER_DOWNLOADS_LINKED_QA_FILE", downloaded.ok);
  await downloaded.arrayBuffer();
  const forbidden = await clients[other].storage
    .from("medical-documents")
    .createSignedUrl(filePath, 60);
  check(
    "OTHER_OWNER_SIGNED_URL_DENIED",
    !!forbidden.error && !forbidden.data?.signedUrl,
  );
  const received = [];
  const channel = clients.doctor
    .channel(runId)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "portal_entries",
        filter: "peer_id=eq." + ids.doctor,
      },
      (payload) => {
        received.push(payload.new.id);
      },
    );
  channels.push(["doctor", channel]);
  await new Promise((yes, no) => {
    const timer = setTimeout(() => no(Error("REALTIME_SUBSCRIBE")), 15000);
    channel.subscribe((status) => {
      if (status === "SUBSCRIBED") {
        clearTimeout(timer);
        yes();
      } else if (["CHANNEL_ERROR", "TIMED_OUT"].includes(status)) {
        clearTimeout(timer);
        no(Error("REALTIME_SUBSCRIBE"));
      }
    });
  });
  const message = await entry(
    owner,
    "message",
    { body: runId + " technical delivery test" },
    undefined,
    ids.doctor,
  );
  const until = Date.now() + 15000;
  while (!received.includes(message.id) && Date.now() < until)
    await new Promise((x) => setTimeout(x, 150));
  check("REALTIME_NEW_MESSAGE_DELIVERED", received.includes(message.id));
  check(
    "DOCTOR_CAN_READ_MESSAGE",
    (await select("doctor", "portal_entries", "id", "id", message.id))
      .length === 1,
  );
  check(
    "OTHER_OWNER_CANNOT_READ_MESSAGE",
    (await select(other, "portal_entries", "id", "id", message.id)).length ===
      0,
  );
  const medicine = await entry(owner, "medicine", {
    name: runId + " fixture",
    patientName: "QA only",
    quantity: "Synthetic test",
    instruction: "Not for medical use",
    time: "08:00",
    stock: 2,
  });
  const dose = await entry(owner, "dose", {
    medicineId: medicine.id,
    date: today,
    taken: true,
  });
  check(
    "DOSE_LINKED_TO_OWN_MEDICINE",
    dose.ownerId === ids[owner] && dose.data.medicineId === medicine.id,
  );
  await denial(
    "MISSING_FAMILY_DATE_DENIED",
    "a",
    "portal_save_entry",
    {
      entity: {
        id: randomUUID(),
        kind: "family",
        revision: 0,
        data: { name: runId },
      },
    },
    /date|birth|invalid/i,
  );
  await denial(
    "FUTURE_DOSE_DENIED",
    owner,
    "portal_save_entry",
    {
      entity: {
        id: randomUUID(),
        kind: "dose",
        revision: 0,
        data: { medicineId: medicine.id, date: "2999-01-01", taken: true },
      },
    },
    /date|invalid|future/i,
  );
  const payment = await entry(owner, "payment", {
    requestId: winner.id,
    method: "online",
    status: "paid",
  });
  check(
    "PAYMENT_REMAINS_AT_CLINIC_UNPAID",
    payment.data.method === "at_clinic" && payment.data.status === "unpaid",
  );
} catch (error) {
  failure = String(error.message || "QA_FAILED");
  report.failure = failure;
  report.checks.push({
    code: "RUN_COMPLETED",
    status: "FAIL",
    reason: failure,
  });
} finally {
  for (const [role, channel] of channels)
    await clients[role].removeChannel(channel).catch(() => {});
  await Promise.all(
    Object.values(clients).map(async (c) => {
      await c.auth.signOut({ scope: "local" }).catch(() => {});
      c.realtime.disconnect();
    }),
  );
  manifest.finishedAt = new Date().toISOString();
  save();
  report.finishedAt = manifest.finishedAt;
  report.passed = report.checks.filter((x) => x.status === "PASS").length;
  report.failed = report.checks.filter((x) => x.status === "FAIL").length;
  writeFileSync(
    resolve(folder, "summary.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(
    JSON.stringify({
      manifestRelativePath:
        "local-only/remaining-release/" + runId + "/manifest.json",
      summary: report,
    }),
  );
}
if (failure) process.exitCode = 1;
