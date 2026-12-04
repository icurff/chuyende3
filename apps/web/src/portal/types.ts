import { z } from 'zod';
export type Role = 'patient' | 'reception' | 'doctor' | 'admin';
export const roleLabels: Record<Role, string> = {
  patient: 'Người bệnh',
  reception: 'Lễ tân',
  doctor: 'Bác sĩ',
  admin: 'Quản trị',
};
export type Profile = {
  id: string;
  email: string;
  displayName: string;
  phone: string;
  role: Role;
  metadata: Record<string, unknown>;
};
export const catalogSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(['doctor', 'facility', 'service']),
  revision: z.number().int().positive(),
  data: z.record(z.string(), z.unknown()),
});
export const entrySchema = z.object({
  id: z.string().min(1),
  kind: z.enum([
    'family',
    'record',
    'lab',
    'medicine',
    'dose',
    'message',
    'review',
    'checkin',
    'preference',
    'payment',
  ]),
  ownerId: z.string(),
  peerId: z.string().nullable().optional(),
  revision: z.number().int().positive(),
  data: z.record(z.string(), z.unknown()),
  createdAt: z.string(),
});
export type CatalogItem = z.infer<typeof catalogSchema>;
export type Entry = z.infer<typeof entrySchema>;
export const val = (
  item: { data: Record<string, unknown> } | undefined,
  key: string,
  fallback = '',
) => String(item?.data[key] ?? fallback);
export const num = (
  item: { data: Record<string, unknown> } | undefined,
  key: string,
  fallback = 0,
) => Number(item?.data[key] ?? fallback);
export const money = (value: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
export const today = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
export function nextDays(count = 7) {
  const result: string[] = [];
  const start = today();
  for (let i = 1; i <= count; i++) {
    const d = new Date(start + 'T12:00:00+07:00');
    d.setUTCDate(d.getUTCDate() + i);
    result.push(
      new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Ho_Chi_Minh',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(d),
    );
  }
  return result;
}
