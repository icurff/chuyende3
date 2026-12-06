/**
 * Điểm vào các màn lễ tân / bác sĩ / quản trị (TV2). Mã được tách theo luồng trong ./staff/.
 * App.tsx tiếp tục lazy-import theo tên từ file này.
 */
export { WorkOverview, Analytics } from './staff/Operations';
export { WorkCalendar, Patients, PatientDetail } from './staff/Schedule';
export { ReceptionQueue } from './staff/Queue';
export { ClinicalRecords } from './staff/Clinical';
export { ManageCatalog, ReviewModeration } from './staff/Catalog';
