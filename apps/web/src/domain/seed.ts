import { execute, type BookingInput, type Database } from './model';
export function seed(): Database {
  let db: Database = { schemaVersion: 1, sessionId: crypto.randomUUID(), requests: [] };
  const add = (
    name: string,
    doctorId: string,
    time: string,
    kind: 'pending' | 'proposal' | 'confirmed',
  ) => {
    const input: BookingInput = {
      doctorId,
      date: '2026-12-07',
      requestedTime: time,
      contactName: name + ' (mẫu)',
      patientName: name + ' (mẫu)',
      phone: 'SỐ-DEMO',
      note: 'Dữ liệu phát triển cục bộ; nhóm cần thay bằng thông tin được phép sử dụng.',
    };
    let result = execute(
      db,
      {
        type: 'create',
        submissionId: crypto.randomUUID(),
        operationId: crypto.randomUUID(),
        input,
      },
      '2026-12-04T02:00:00.000Z',
      'fixture',
    );
    db = result.db;
    if (kind !== 'pending') {
      result = execute(
        db,
        kind === 'confirmed'
          ? {
              type: 'confirm',
              id: result.request.id,
              revision: 1,
              operationId: crypto.randomUUID(),
            }
          : {
              type: 'propose',
              id: result.request.id,
              revision: 1,
              operationId: crypto.randomUUID(),
              time: '10:30',
              reason: 'Điều chỉnh lịch bác sĩ trong tình huống mẫu.',
            },
        '2026-12-04T02:15:00.000Z',
        'fixture',
      );
      db = result.db;
    }
  };
  add('Nguyễn An', 'bs-lan', '09:00', 'confirmed');
  add('Lê Mai', 'bs-ha', '08:30', 'proposal');
  add('Trần Bình', 'bs-minh', '14:00', 'pending');
  add('Phạm Linh', 'bs-lan', '09:30', 'pending');
  return db;
}
