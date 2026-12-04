import { z } from 'zod';

export const slots = [
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
];
export const doctors = [
  {
    id: 'bs-lan',
    name: 'BS. Nguyễn Ngọc Lan',
    initials: 'NL',
    specialty: 'Nội tổng quát',
    color: 'sage',
    description: 'Thăm khám và tư vấn sức khỏe tổng quát',
  },
  {
    id: 'bs-minh',
    name: 'BS. Trần Hoàng Minh',
    initials: 'HM',
    specialty: 'Tim mạch',
    color: 'sand',
    description: 'Thăm khám chuyên khoa tim mạch',
  },
  {
    id: 'bs-ha',
    name: 'BS. Lê Thanh Hà',
    initials: 'TH',
    specialty: 'Nhi khoa',
    color: 'lilac',
    description: 'Chăm sóc sức khỏe dành cho trẻ em',
  },
];
export const labels = {
  pending: 'Chờ xác nhận',
  reschedule: 'Chờ phản hồi giờ mới',
  reschedule_accepted: 'Đã đồng ý · chờ xác nhận',
  reschedule_declined: 'Đã từ chối · chờ xử lý',
  confirmed: 'Đã xác nhận',
  cancelled: 'Đã hủy',
} as const;
const status = z.enum([
  'pending',
  'reschedule',
  'reschedule_accepted',
  'reschedule_declined',
  'confirmed',
  'cancelled',
]);
const dateSchema = z.iso.date();
const timeSchema = z.string().refine((t) => slots.includes(t), 'Giờ không có trong lịch mẫu');
const text = z.string().trim().min(1);
const eventSchema = z.object({
  eventId: text,
  operationId: text,
  signature: text,
  seq: z.number().int().positive(),
  role: z.enum(['patient', 'staff']),
  action: text,
  before: status.nullable(),
  after: status,
  at: z.iso.datetime(),
  source: z.enum(['demo', 'fixture', 'app']),
  detail: text,
  proposalId: text.optional(),
  time: timeSchema.optional(),
  reason: text.optional(),
});
export const requestSchema = z
  .object({
    id: text,
    submissionId: text,
    submissionSignature: text,
    revision: z.number().int().positive(),
    doctorId: text,
    date: dateSchema,
    requestedTime: timeSchema,
    contactName: text,
    phone: text,
    patientName: text,
    patientProfileId: text.optional(),
    ownerId: text.optional(),
    note: z.string(),
    status,
    proposal: z.object({ id: text, time: timeSchema, reason: text }).optional(),
    confirmedTime: timeSchema.optional(),
    createdAt: z.iso.datetime(),
    events: z.array(eventSchema).min(1),
  })
  .superRefine((r, ctx) => {
    const issue = (message: string) => ctx.addIssue({ code: 'custom', message });
    if (r.revision !== r.events.length || r.events.at(-1)?.after !== r.status)
      issue('Revision/lịch sử không nhất quán');
    if (r.events[0]?.before !== null || r.events[0]?.after !== 'pending')
      issue('Thiếu sự kiện gửi');
    r.events.forEach((e, i) => {
      if (e.seq !== i + 1 || (i > 0 && e.before !== r.events[i - 1].after))
        issue('Chuỗi lịch sử không hợp lệ');
    });
    if (new Set(r.events.map((e) => e.operationId)).size !== r.events.length)
      issue('Trùng lượt thao tác');
    if (
      ['reschedule', 'reschedule_accepted', 'reschedule_declined'].includes(r.status) &&
      !r.proposal
    )
      issue('Thiếu vòng đề nghị');
    if (
      r.proposal &&
      r.events.filter((e) => e.action === 'propose').at(-1)?.proposalId !== r.proposal.id
    )
      issue('Sai vòng đề nghị hiện hành');
    if (r.status === 'confirmed') {
      const last = r.events.at(-1);
      if (!r.confirmedTime || last?.action !== 'confirm' || last.time !== r.confirmedTime)
        issue('Thiếu giờ chốt hợp lệ');
      const expected = last?.before === 'reschedule_accepted' ? r.proposal?.time : r.requestedTime;
      if (r.confirmedTime !== expected) issue('Giờ chốt không đúng nguồn');
    } else if (r.confirmedTime) issue('Chưa xác nhận nhưng có giờ chốt');
  });
export const databaseSchema = z
  .object({
    schemaVersion: z.literal(1),
    sessionId: text,
    requests: z.array(requestSchema),
  })
  .superRefine((db, ctx) => {
    const ids = db.requests.map((r) => r.id),
      submissions = db.requests.map((r) => (r.ownerId ?? 'local') + ':' + r.submissionId);
    const held = db.requests
      .filter((r) => r.status === 'confirmed')
      .map((r) => [r.doctorId, r.date, r.confirmedTime].join('|'));
    if (
      new Set(ids).size !== ids.length ||
      new Set(submissions).size !== submissions.length ||
      new Set(held).size !== held.length
    )
      ctx.addIssue({ code: 'custom', message: 'Trùng mã hoặc trùng giờ đã xác nhận' });
  });
export type Status = z.infer<typeof status>;
export type Request = z.infer<typeof requestSchema>;
export type Database = z.infer<typeof databaseSchema>;
export type BookingInput = Pick<
  Request,
  | 'doctorId'
  | 'date'
  | 'requestedTime'
  | 'contactName'
  | 'phone'
  | 'patientName'
  | 'note'
  | 'patientProfileId'
>;
type BaseCommand = { operationId: string };
export type Command =
  | (BaseCommand & { type: 'create'; submissionId: string; input: BookingInput })
  | (BaseCommand & { type: 'confirm'; id: string; revision: number })
  | (BaseCommand & { type: 'cancel'; id: string; revision: number; reason: string })
  | (BaseCommand & { type: 'propose'; id: string; revision: number; time: string; reason: string })
  | (BaseCommand & {
      type: 'respond';
      id: string;
      revision: number;
      proposalId: string;
      accept: boolean;
    });

export function available(db: Database, doctorId: string, date: string, time: string) {
  return (
    doctorId.trim().length > 0 &&
    dateSchema.safeParse(date).success &&
    slots.includes(time) &&
    !db.requests.some(
      (r) =>
        r.doctorId === doctorId &&
        r.date === date &&
        r.status === 'confirmed' &&
        r.confirmedTime === time,
    )
  );
}
export function execute(
  db: Database,
  command: Command,
  now = new Date().toISOString(),
  source: 'demo' | 'fixture' | 'app' = 'app',
  actorRole?: 'patient' | 'staff',
): { db: Database; request: Request } {
  const signature = JSON.stringify(command);
  const previous = db.requests.find((r) =>
    r.events.some((e) => e.operationId === command.operationId),
  );
  if (previous) {
    if (previous.events.find((e) => e.operationId === command.operationId)?.signature !== signature)
      throw Error('Khóa thao tác đã được dùng cho nội dung khác.');
    return { db, request: previous };
  }
  let record: Request;
  let before: Status | null = null,
    detail: string,
    role: 'patient' | 'staff';
  if (command.type === 'create') {
    const input = {
      ...command.input,
      contactName: command.input.contactName.trim(),
      phone: command.input.phone.trim(),
      patientName: command.input.patientName.trim(),
      note: command.input.note.trim(),
    };
    const submissionSignature = JSON.stringify(input);
    const old = db.requests.find((r) => r.submissionId === command.submissionId);
    if (old) {
      if (old.submissionSignature !== submissionSignature)
        throw Error('Lượt gửi đã được lưu với nội dung khác. Hãy bắt đầu lượt mới.');
      return { db, request: old };
    }
    if (!input.contactName || !input.phone || !input.patientName)
      throw Error('Vui lòng nhập đủ tên người liên hệ, số liên hệ và tên người khám.');
    if (!available(db, input.doctorId, input.date, input.requestedTime))
      throw Error('Khung giờ này không còn khả dụng. Vui lòng chọn lại.');
    record = {
      ...input,
      id: 'YC-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
      submissionId: command.submissionId,
      submissionSignature,
      revision: 1,
      status: 'pending',
      createdAt: now,
      events: [],
    };
    detail = 'Đã gửi yêu cầu đặt lịch; chưa giữ chỗ.';
    role = 'patient';
  } else {
    const found = db.requests.find((r) => r.id === command.id);
    if (!found) throw Error('Không tìm thấy yêu cầu.');
    if (found.revision !== command.revision)
      throw Error('Yêu cầu đã thay đổi. Hãy xem lại phiên bản mới trước khi thao tác.');
    record = structuredClone(found);
    before = record.status;
    record.revision++;
    role = command.type === 'respond' || command.type === 'cancel' ? 'patient' : 'staff';
    if (command.type === 'cancel') {
      if (record.status === 'cancelled' || !command.reason.trim())
        throw Error('Cần yêu cầu còn hiệu lực và lý do hủy.');
      record.status = 'cancelled';
      delete record.confirmedTime;
      detail = 'Đã hủy yêu cầu: ' + command.reason.trim();
    } else if (command.type === 'confirm') {
      if (!['pending', 'reschedule_declined', 'reschedule_accepted'].includes(record.status))
        throw Error('Trạng thái này không cho phép xác nhận.');
      const time =
        record.status === 'reschedule_accepted' ? record.proposal?.time : record.requestedTime;
      if (!time || !available(db, record.doctorId, record.date, time))
        throw Error('Giờ cần xác nhận đã hết chỗ. Hãy đề nghị giờ khác.');
      record.status = 'confirmed';
      record.confirmedTime = time;
      detail = 'Lễ tân đã xác nhận lịch khám lúc ' + time + '.';
    } else if (command.type === 'propose') {
      const recovery =
        record.status === 'reschedule_accepted' &&
        record.proposal &&
        !available(db, record.doctorId, record.date, record.proposal.time);
      if (!['pending', 'reschedule_declined'].includes(record.status) && !recovery)
        throw Error('Chưa thể đề nghị vòng mới ở trạng thái hiện tại.');
      const forbidden = recovery ? record.proposal?.time : record.requestedTime;
      if (
        !command.reason.trim() ||
        command.time === forbidden ||
        !available(db, record.doctorId, record.date, command.time)
      )
        throw Error('Chọn giờ thay thế còn trống, khác giờ hiện tại và nhập lý do.');
      record.proposal = {
        id: crypto.randomUUID(),
        time: command.time,
        reason: command.reason.trim(),
      };
      record.status = 'reschedule';
      detail = 'Đề nghị ' + command.time + ' · ' + command.reason.trim();
    } else {
      if (record.status !== 'reschedule' || record.proposal?.id !== command.proposalId)
        throw Error('Vòng đề nghị này không còn chờ phản hồi.');
      record.status = command.accept ? 'reschedule_accepted' : 'reschedule_declined';
      detail = command.accept
        ? 'Người đặt đồng ý giờ mới; chờ lễ tân xác nhận.'
        : 'Người đặt từ chối giờ mới; giữ giờ mong muốn ban đầu.';
    }
  }
  role = actorRole ?? role;
  record.events.push({
    eventId: crypto.randomUUID(),
    operationId: command.operationId,
    signature,
    seq: record.revision,
    role,
    action: command.type,
    before,
    after: record.status,
    at: now,
    source,
    detail,
    ...(command.type === 'propose' || command.type === 'respond'
      ? {
          proposalId: record.proposal?.id,
          time: record.proposal?.time,
          reason: record.proposal?.reason,
        }
      : {}),
    ...(command.type === 'confirm' ? { time: record.confirmedTime } : {}),
  });
  const next = {
    ...db,
    requests:
      command.type === 'create'
        ? [record, ...db.requests]
        : db.requests.map((r) => (r.id === record.id ? record : r)),
  };
  databaseSchema.parse(next);
  return { db: next, request: record };
}
export function formatDate(date: string) {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date + 'T12:00:00'));
}
export function groupOf(r: Request) {
  return r.status === 'confirmed'
    ? 'confirmed'
    : r.status === 'reschedule'
      ? 'reply'
      : r.status === 'cancelled'
        ? 'cancelled'
        : 'waiting';
}
