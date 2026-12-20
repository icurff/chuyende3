import { today } from './types';
export function validDate(value: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    value >= '0001-01-01' &&
    !Number.isNaN(Date.parse(value + 'T00:00:00Z')) &&
    new Date(value + 'T00:00:00Z').toISOString().slice(0, 10) === value
  );
}
export function validateBirthDate(value: unknown) {
  if (typeof value !== 'string' || (value !== '' && (!validDate(value) || value > today())))
    throw Error('Ngày sinh không hợp lệ hoặc ở tương lai.');
}
export function validateMedicine(data: Record<string, unknown>) {
  for (const key of ['name', 'patientName', 'quantity', 'instruction']) {
    if (typeof data[key] !== 'string' || !String(data[key]).trim())
      throw Error('Vui lòng điền đầy đủ thông tin thuốc theo đơn.');
  }
  if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(String(data.time ?? '')))
    throw Error('Giờ nhắc thuốc không hợp lệ.');
  if (!/^\d+$/.test(String(data.stock ?? '') || '0'))
    throw Error('Số lượng còn phải là số nguyên không âm.');
  if (data.expiry && !validDate(String(data.expiry))) throw Error('Hạn sử dụng không hợp lệ.');
}

export function validateFamily(data: Record<string, unknown>) {
  if (typeof data.birthDate !== 'string' || !data.birthDate)
    throw Error('Vui lòng nhập ngày sinh của thành viên.');
  validateBirthDate(data.birthDate);
}
export function validateDose(data: Record<string, unknown>) {
  if (typeof data.date !== 'string' || !validDate(data.date) || data.date > today())
    throw Error('Ngày ghi nhận thuốc không hợp lệ hoặc ở tương lai.');
  if (typeof data.taken !== 'boolean') throw Error('Trạng thái dùng thuốc không hợp lệ.');
}
