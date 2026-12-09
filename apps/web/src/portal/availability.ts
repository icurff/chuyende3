import { available, type Database } from '../domain/model';
import { today, val, type CatalogItem } from './types';
export function doctorAcceptsBookings(catalog: CatalogItem[], doctor: CatalogItem) {
  return (
    doctor.kind === 'doctor' &&
    doctor.data.active !== false &&
    catalog.some(
      (c) => c.kind === 'facility' && c.id === val(doctor, 'facilityId') && c.data.active !== false,
    )
  );
}
export function clinicAvailable(
  db: Database,
  catalog: CatalogItem[],
  doctorId: string,
  date: string,
  time: string,
) {
  const doctor = catalog.find((c) => c.kind === 'doctor' && c.id === doctorId);
  if (!doctor || !doctorAcceptsBookings(catalog, doctor) || date < today()) return false;
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date());
  if (date === today() && time <= clock) return false;
  const days = val(doctor, 'workingDays', '1,2,3,4,5,6') || '1,2,3,4,5,6';
  const day = new Date(date + 'T12:00:00Z').getUTCDay().toString();
  if (
    !days.split(',').includes(day) ||
    val(doctor, 'blockedTimes')
      .split(',')
      .map((s) => s.trim())
      .includes(time)
  )
    return false;
  return available(db, doctorId, date, time);
}
