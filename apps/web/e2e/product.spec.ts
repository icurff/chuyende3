import { expect, test, type Page } from '@playwright/test';
test.setTimeout(90_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
async function role(page: Page, value: string) {
  await page.goto('/cai-dat');
  await page.locator('.development-tools select').selectOption(value);
  await expect(page).toHaveURL(
    value === 'patient' ? /\/tong-quan$/ : value === 'doctor' ? /\/chuyen-mon$/ : /\/quan-ly$/,
  );
}
async function book(page: Page, name = 'QA web patient') {
  await page.goto('/dat-lich');
  await page.getByRole('button', { name: '09:30', exact: true }).click();
  await page.locator('[name=contactName]').fill(name);
  await page.locator('[name=phone]').fill('QA-CONTACT');
  await page.getByRole('button', { name: 'Gửi yêu cầu đặt lịch', exact: true }).click();
  await expect(page).toHaveURL(/\/yeu-cau\/YC-/);
  return page.url().split('/').at(-1)!;
}
test('patient pages, detail pages and auth screens render without errors or overflow', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/tong-quan');
  const ids = await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('antam.portal.local.v2')!);
    return {
      request: s.db.requests[0].id,
      confirmed: s.db.requests.find((r: { status: string }) => r.status === 'confirmed').id,
    };
  });
  const routes = [
    '/tong-quan',
    '/bac-si',
    '/bac-si/bs-lan',
    '/co-so-y-te',
    '/co-so-y-te/an-tam-center',
    '/dich-vu',
    '/dat-lich',
    '/lich-hen',
    '/lich-hen/' + ids.request,
    '/phieu-hen/' + ids.confirmed,
    '/thanh-toan/' + ids.request,
    '/ho-so-y-te',
    '/ho-so-y-te/record-example',
    '/don-thuoc/record-example',
    '/ket-qua',
    '/gia-dinh',
    '/gia-dinh/family-self',
    '/tu-thuoc',
    '/nhat-ky-thuoc',
    '/tin-nhan',
    '/thong-bao',
    '/tai-khoan',
    '/cai-dat',
    '/ho-tro',
    '/tro-ly',
    '/dang-nhap',
    '/dang-ky',
    '/quen-mat-khau',
    '/dat-lai-mat-khau',
  ];
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('main h1').last()).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      route,
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});
test('staff, doctor and admin pages render with role guards', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/quan-ly');
  await expect(page.getByRole('heading', { name: 'Không có quyền truy cập' })).toBeVisible();
  await role(page, 'reception');
  for (const route of [
    '/quan-ly',
    '/quan-ly/lich-hen',
    '/quan-ly/lich-kham',
    '/quan-ly/tiep-don',
    '/quan-ly/benh-nhan',
  ]) {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      route,
    ).toBe(true);
  }
  await page.goto('/quan-ly/bac-si');
  await expect(page.getByRole('heading', { name: 'Không có quyền truy cập' })).toBeVisible();
  await role(page, 'doctor');
  for (const route of [
    '/chuyen-mon',
    '/chuyen-mon/lich-kham',
    '/chuyen-mon/benh-nhan',
    '/chuyen-mon/ho-so',
    '/tin-nhan',
  ]) {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      route,
    ).toBe(true);
  }
  await role(page, 'admin');
  for (const route of [
    '/quan-ly',
    '/quan-ly/bac-si',
    '/quan-ly/co-so',
    '/quan-ly/dich-vu',
    '/quan-ly/danh-gia',
    '/quan-ly/thong-ke',
    '/quan-ly/tai-khoan',
  ]) {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      route,
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});
test('booking, rescheduling, QR ticket and cancellation work end to end', async ({ page }) => {
  const id = await book(page);
  await role(page, 'reception');
  await page.goto('/quan-ly/lich-hen/' + id);
  await page.getByRole('button', { name: 'Đề nghị giờ khác', exact: true }).click();
  await page.getByLabel('Giờ thay thế cùng ngày').selectOption('10:00');
  await page.getByLabel('Lý do đề nghị').fill('QA schedule');
  await page.getByRole('button', { name: 'Gửi đề nghị mới' }).click();
  await expect(page.locator('.detail-title .badge')).toHaveText('Chờ phản hồi giờ mới');
  await role(page, 'patient');
  await page.goto('/lich-hen/' + id);
  await page.getByRole('button', { name: 'Đồng ý giờ mới' }).click();
  await expect(page.locator('.detail-title .badge')).toHaveText('Đã đồng ý · chờ xác nhận');
  await expect(page.locator('.confirmed-time')).toHaveCount(0);
  await role(page, 'reception');
  await page.goto('/quan-ly/lich-hen/' + id);
  await page.getByRole('button', { name: 'Xác nhận lịch khám', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('giờ đề nghị đã được đồng ý');
  await page.getByRole('dialog').getByRole('button', { name: 'Chốt 10:00' }).click();
  await expect(page.locator('.confirmed-time')).toContainText('10:00');
  await role(page, 'patient');
  await page.goto('/phieu-hen/' + id);
  await expect(page.locator('.ticket-qr')).toBeVisible();
  expect(await page.locator('.ticket-qr').getAttribute('src')).toMatch(/^data:image\/png/);
  await page.goto('/dat-lich');
  await expect(page.getByRole('button', { name: '10:00', exact: true })).toBeDisabled();
  await page.goto('/lich-hen');
  const row = page.locator('.appointment-item').filter({ hasText: id });
  await row.getByRole('button', { name: 'Hủy lịch' }).click();
  await page.getByRole('dialog').getByLabel('Lý do hủy').fill('QA cancellation');
  await page.getByRole('dialog').getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Đã hủy', exact: true }).click();
  await expect(page.locator('.appointment-item').filter({ hasText: id })).toContainText('Đã hủy');
  await page.goto('/phieu-hen/' + id);
  await expect(page.locator('.ticket-qr')).toHaveCount(0);
});
test('family create/edit and member booking retain the right patient', async ({ page }) => {
  await page.goto('/gia-dinh');
  await page.getByRole('button', { name: 'Thêm thành viên', exact: true }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel('Họ và tên').fill('QA family member');
  await modal.getByLabel('Quan hệ').selectOption('Con');
  await modal.getByLabel('Ngày sinh').fill('2018-01-01');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(modal).toHaveCount(0);
  const member = page.locator('.member-card').filter({ hasText: 'QA family member' });
  await expect(member).toBeVisible();
  await member.getByRole('link', { name: 'Xem hồ sơ' }).click();
  await page.getByRole('link', { name: 'Đặt lịch cho người thân' }).click();
  await expect(page.locator('[name=patientName]')).toHaveValue('QA family member');
  await expect(page.getByLabel('Người thân', { exact: true })).toBeChecked();
  await page.goto('/gia-dinh');
  await page.getByRole('button', { name: 'Sửa QA family member' }).click();
  await page.getByRole('dialog').getByLabel('Họ và tên').fill('QA family edited');
  await page.getByRole('dialog').getByRole('button', { name: 'Lưu thay đổi' }).click();
  await page.reload();
  await expect(page.locator('.member-card').filter({ hasText: 'QA family edited' })).toBeVisible();
});
test('medicine logging and two-way private local conversations persist', async ({ page }) => {
  await page.goto('/tu-thuoc');
  await page.getByRole('button', { name: 'Thêm thuốc', exact: true }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel('Tên thuốc').fill('QA fictional medicine');
  await modal.getByLabel('Người sử dụng').fill('QA patient');
  await modal.getByLabel('Liều theo đơn đã được kê').fill('QA fixture only');
  await modal.getByLabel('Giờ nhắc').fill('08:00');
  await modal.getByLabel('Hướng dẫn theo đơn').fill('Not a real prescription');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await page.goto('/nhat-ky-thuoc');
  await page
    .locator('.medication-row')
    .filter({ hasText: 'QA fictional medicine' })
    .getByRole('button', { name: 'Ghi nhận đã dùng' })
    .click();
  await page.reload();
  await expect(
    page.locator('.medication-row').filter({ hasText: 'QA fictional medicine' }),
  ).toContainText('Đã ghi nhận');
  await page.goto('/tin-nhan');
  await page.getByRole('textbox', { name: 'Nội dung tin nhắn' }).fill('QA patient message');
  await page.getByRole('button', { name: 'Gửi tin nhắn', exact: true }).click();
  await expect(
    page.locator('.message-bubble').filter({ hasText: 'QA patient message' }),
  ).toBeVisible();
  await role(page, 'doctor');
  await page.goto('/tin-nhan');
  await expect(
    page.locator('.message-bubble').filter({ hasText: 'QA patient message' }),
  ).toBeVisible();
  await page.getByRole('textbox', { name: 'Nội dung tin nhắn' }).fill('QA clinician response');
  await page.getByRole('button', { name: 'Gửi tin nhắn', exact: true }).click();
  await role(page, 'patient');
  await page.goto('/tin-nhan');
  await expect(
    page.locator('.message-bubble').filter({ hasText: 'QA clinician response' }),
  ).toBeVisible();
});
test('check-in, examination and clinical record reach the patient', async ({ page }) => {
  const id = await book(page, 'QA clinical patient');
  await role(page, 'reception');
  await page.goto('/quan-ly/lich-hen/' + id);
  await page.getByRole('button', { name: 'Xác nhận lịch khám', exact: true }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Chốt / })
    .click();
  await expect(page.locator('.detail-title .badge')).toHaveText('Đã xác nhận');
  await page.goto('/quan-ly/tiep-don');
  await page.getByLabel('Mã yêu cầu / nội dung QR').fill('ANTAM:' + id);
  await page.getByRole('button', { name: 'Kiểm tra và tiếp đón' }).click();
  await expect(page.locator('.queue-row').filter({ hasText: id })).toBeVisible();
  await role(page, 'patient');
  await page.goto('/lich-hen');
  await expect(
    page
      .locator('.appointment-item')
      .filter({ hasText: id })
      .getByRole('button', { name: 'Hủy lịch', exact: true }),
  ).toHaveCount(0);
  await role(page, 'reception');
  await page.goto('/quan-ly/tiep-don');
  await page
    .locator('.queue-row')
    .filter({ hasText: id })
    .getByRole('button', { name: 'Gọi vào khám' })
    .click();
  await role(page, 'doctor');
  await page.goto('/chuyen-mon/ho-so?request=' + id);
  await page.getByRole('button', { name: 'Tạo phiếu khám', exact: true }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel('Tên phiếu khám').fill('QA clinical record');
  await modal.getByLabel('Lý do khám').fill('QA fixture');
  await modal
    .getByLabel('Nhận định / kết luận của bác sĩ')
    .fill('QA fixture, no clinical conclusion');
  await modal.getByLabel('Hướng dẫn theo dõi').fill('QA follow-up');
  await modal.getByLabel('Đơn thuốc và hướng dẫn đã kê').fill('No real medication');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(modal).toHaveCount(0);
  await page.getByRole('button', { name: 'Thêm kết quả xét nghiệm' }).click();
  await page.getByRole('dialog').getByLabel('Tên kết quả').fill('QA lab attachment');
  await page.getByRole('dialog').getByLabel('Loại tài liệu').selectOption('Xét nghiệm');
  await page
    .getByRole('dialog')
    .locator('input[type=file]')
    .setInputFiles({
      name: 'qa.png',
      mimeType: 'image/png',
      buffer: Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jlfkAAAAASUVORK5CYII=',
        'base64',
      ),
    });
  await page.getByRole('dialog').getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await role(page, 'patient');
  await page.goto('/ho-so-y-te');
  await page.getByRole('link').filter({ hasText: 'QA clinical record' }).click();
  await expect(page.locator('main')).toContainText('QA fixture, no clinical conclusion');
  await page.goto('/ket-qua');
  await page
    .locator('.lab-row')
    .filter({ hasText: 'QA lab attachment' })
    .getByRole('button', { name: 'Xem kết quả' })
    .click();
  await expect(page.getByRole('link', { name: 'Mở tệp kết quả' })).toHaveAttribute(
    'href',
    /^data:image/,
  );
});
test('catalog changes reach patient views; missing IDs and missing cloud are explicit', async ({
  page,
}) => {
  await page.goto('/tong-quan');
  await role(page, 'admin');
  await page.goto('/quan-ly/dich-vu');
  await page.getByRole('button', { name: 'Thêm mới', exact: true }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel('Tên dịch vụ').fill('QA new service');
  await modal.getByLabel('Chuyên khoa').fill('Nội tổng quát');
  await modal.getByLabel('Phí tham khảo').fill('100000');
  await modal.getByLabel('Thời gian dự kiến (phút)').fill('30');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(modal).toHaveCount(0);
  await role(page, 'patient');
  await page.goto('/dich-vu');
  await expect(page.locator('.service-card').filter({ hasText: 'QA new service' })).toBeVisible();
  await page.goto('/lich-hen/UNKNOWN-ID');
  await expect(page.locator('.contact-card')).toHaveCount(0);
  await expect(page.locator('main')).toContainText('Không tìm thấy yêu cầu');
  await page.goto('/dang-nhap');
  await page.getByLabel('Địa chỉ email').fill('qa@example.com');
  await page.getByLabel('Mật khẩu', { exact: true }).fill('QA-password');
  await page.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('chưa kết nối Supabase');
});

test('clinical web (TV2): desk filters, scope guards, queue rules and mocked role admin', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const id = await book(page, 'QA scope patient');
  await role(page, 'reception');
  // BR-W19: từ khoá + trạng thái giữ trên URL; count tính trước status.
  await page.goto('/quan-ly/lich-hen?q=qa%20scope&trang-thai=confirmed');
  await expect(page.locator('main')).toContainText('Không có yêu cầu ở trạng thái này');
  await page.getByRole('button', { name: /^Tất cả/ }).click();
  await expect(page.locator('main')).toContainText(id);
  await page.goto('/quan-ly/lich-hen?q=khong-ton-tai-xyz');
  await expect(page.locator('main')).toContainText('Không có yêu cầu khớp từ khoá');
  // Quầy: chưa xác nhận thì không cấp số.
  await page.goto('/quan-ly/tiep-don');
  await page.getByLabel('Mã yêu cầu / nội dung QR').fill(id.toLowerCase());
  await page.getByRole('button', { name: 'Kiểm tra và tiếp đón' }).click();
  await expect(page.getByRole('alert')).toContainText('chưa được xác nhận');
  await page.getByLabel('Mã yêu cầu / nội dung QR').fill('YC-KHONGCO');
  await page.getByRole('button', { name: 'Kiểm tra và tiếp đón' }).click();
  await expect(page.getByRole('alert')).toContainText('Không tìm thấy mã YC-KHONGCO');
  // Lễ tân không thấy nội dung lâm sàng.
  await page.goto('/quan-ly/benh-nhan/' + id);
  await expect(page.locator('main')).toContainText('chỉ hiển thị cho bác sĩ được phân công');
  // Bác sĩ không được phân công không mở được qua URL (booking mặc định là BS. Lan).
  await page.evaluate(() => {
    const key = 'antam.portal.local.v2';
    const state = JSON.parse(localStorage.getItem(key)!);
    state.profile = { ...state.profile, id: 'doctor-minh', role: 'doctor', displayName: 'QA' };
    localStorage.setItem(key, JSON.stringify(state));
  });
  await page.goto('/chuyen-mon/benh-nhan/' + id);
  await expect(page.locator('main')).toContainText('không thuộc phạm vi được phân công');
  await page.goto('/chuyen-mon/ho-so?request=' + id);
  await expect(page.locator('main')).toContainText(
    'Không tìm thấy lịch đã xác nhận được phân công',
  );
  // Route không tồn tại.
  await page.goto('/khong-co-trang-nay');
  await expect(page.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeVisible();
  // Admin: danh sách tài khoản mock + không hạ admin cuối.
  await role(page, 'admin');
  await page.goto('/quan-ly/tai-khoan');
  await expect(page.locator('main')).toContainText('tài khoản mẫu');
  const adminRow = page.locator('.management-row').filter({ hasText: 'Quản trị viên (mẫu)' });
  await expect(adminRow).toContainText('Quản trị viên cuối cùng');
  const newUser = page.locator('.management-row').filter({ hasText: 'Tài khoản mới đăng ký' });
  await newUser.getByRole('combobox').selectOption('reception');
  await newUser.getByRole('button', { name: 'Lưu quyền' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Đổi vai trò' }).click();
  await expect(page.locator('main')).toContainText('Người bệnh → Lễ tân');
  // Danh mục: UID không phải tài khoản bác sĩ bị chặn, giữ nguyên form.
  await page.goto('/quan-ly/bac-si');
  await page
    .locator('.management-row')
    .filter({ hasText: 'BS. Nguyễn Ngọc Lan' })
    .getByRole('button', { name: 'Chỉnh sửa' })
    .click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel(/UID tài khoản bác sĩ/).fill('mock-new-user');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(modal.getByRole('alert')).toContainText('chưa phải tài khoản có vai trò Bác sĩ');
  await expect(modal.getByLabel(/UID tài khoản bác sĩ/)).toHaveValue('mock-new-user');
  expect(errors).toEqual([]);
});
test('corrupt local data blocks actions and empty data is not silently replaced', async ({
  page,
}) => {
  await page.goto('/tong-quan');
  await page.evaluate(() => {
    const key = 'antam.portal.local.v2';
    const state = JSON.parse(localStorage.getItem(key)!);
    state.db.requests = [];
    localStorage.setItem(key, JSON.stringify(state));
  });
  await page.goto('/lich-hen');
  await expect(page.locator('.appointment-item')).toHaveCount(0);
  await page.evaluate(() => localStorage.setItem('antam.portal.local.v2', '{broken'));
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Không thể tải dữ liệu' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Gửi yêu cầu đặt lịch' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Khôi phục dữ liệu phát triển' }).click();
  await page.getByRole('button', { name: 'Giữ dữ liệu', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Không thể tải dữ liệu' })).toBeVisible();
  await page.getByRole('button', { name: 'Khôi phục dữ liệu phát triển' }).click();
  await page.getByRole('button', { name: 'Khôi phục', exact: true }).click();
  await expect(page.locator('.health-hero')).toBeVisible();
});

test('confirmation closes when another tab changes the appointment revision', async ({
  page,
  context,
}) => {
  await page.goto('/tong-quan');
  const id = await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('antam.portal.local.v2')!);
    return s.db.requests.find((r: { status: string }) => r.status === 'pending').id;
  });
  await role(page, 'reception');
  await page.goto('/quan-ly/lich-hen/' + id);
  await page
    .getByRole('button', { name: 'X\u00e1c nh\u1eadn l\u1ecbch kh\u00e1m', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const other = await context.newPage();
  await other.goto('/tong-quan');
  await other.evaluate(async (id: string) => {
    // Exercise actual domain transitions, emulating an update from a second desk and the patient.
    // @ts-expect-error Vite browser module path, not a TypeScript filesystem import.
    const { execute } = await import('/src/domain/model.ts');
    const key = 'antam.portal.local.v2';
    const state = JSON.parse(localStorage.getItem(key)!);
    const r = state.db.requests.find((r: { id: string }) => r.id === id);
    let next = execute(state.db, {
      type: 'propose',
      id,
      revision: r.revision,
      time: '10:30',
      reason: 'QA concurrent update',
      operationId: crypto.randomUUID(),
    });
    next = execute(next.db, {
      type: 'respond',
      id,
      revision: next.request.revision,
      proposalId: next.request.proposal.id,
      accept: true,
      operationId: crypto.randomUUID(),
    });
    state.db = next.db;
    localStorage.setItem(key, JSON.stringify(state));
  }, id);
  await expect(page.locator('.stale-banner')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'X\u00e1c nh\u1eadn l\u1ecbch kh\u00e1m', exact: true }),
  ).toBeDisabled();
  await page.locator('.stale-banner button').click();
  await page
    .getByRole('button', { name: 'X\u00e1c nh\u1eadn l\u1ecbch kh\u00e1m', exact: true })
    .click();
  await page.getByRole('dialog').getByRole('button', { name: 'Ch\u1ed1t 10:30' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.confirmed-time')).toContainText('10:30');
  await other.close();
});

test('staff attachments open as viewable blobs with a working same-tab fallback', async ({
  page,
}) => {
  await page.goto('/tong-quan');
  const id = await page.evaluate(() => {
    const key = 'antam.portal.local.v2';
    const state = JSON.parse(localStorage.getItem(key)!);
    const r = state.db.requests.find((r: { status: string }) => r.status === 'confirmed');
    state.profile = { ...state.profile, id: 'doctor-lan', role: 'doctor' };
    const canvas = document.createElement('canvas');
    canvas.width = 10;
    canvas.height = 10;
    state.entries.push({
      id: 'qa-attachment-review',
      kind: 'lab',
      ownerId: 'local-patient',
      revision: 1,
      createdAt: new Date().toISOString(),
      data: {
        requestId: r.id,
        title: 'QA attachment',
        filePath: 'mock://qa/image.png',
        fileData: canvas.toDataURL('image/png'),
      },
    });
    localStorage.setItem(key, JSON.stringify(state));
    return r.id;
  });
  for (const route of ['/chuyen-mon/ho-so?request=' + id, '/chuyen-mon/benh-nhan/' + id]) {
    await page.goto(route);
    const opened = page.waitForEvent('popup');
    await page.getByRole('button', { name: /M\u1edf t\u1ec7p/ }).click();
    const popup = await opened;
    await expect(popup).toHaveURL(/^blob:/);
    await expect(popup.locator('img')).toBeVisible();
    expect(
      await popup.locator('img').evaluate((img) => (img as HTMLImageElement).naturalWidth),
    ).toBe(10);
    await popup.close();
  }
  for (const route of ['/chuyen-mon/ho-so?request=' + id, '/chuyen-mon/benh-nhan/' + id]) {
    await page.goto(route);
    await page.evaluate(() => {
      window.open = () => null;
    });
    await page.getByRole('button', { name: /Mở tệp/ }).click();
    const fallback = page.getByRole('link', { name: 'Xem tệp trong tab hiện tại' });
    await expect(fallback).toHaveAttribute('href', /^blob:/);
    await expect(fallback).toHaveAttribute('target', '_self');
    await expect(page.getByRole('alert')).toHaveCount(0);
    await fallback.click();
    await expect(page).toHaveURL(/^blob:/);
    await expect(page.locator('img')).toBeVisible();
    expect(
      await page.locator('img').evaluate((img) => (img as HTMLImageElement).naturalWidth),
    ).toBe(10);
  }
});

test('self profile selection and medicine history are protected', async ({ page }) => {
  await page.goto('/gia-dinh');
  await page.getByRole('button', { name: 'Thêm thành viên', exact: true }).click();
  await expect(
    page
      .getByRole('dialog')
      .getByLabel('Quan hệ')
      .locator('option', { hasText: /^Bản thân$/ }),
  ).toHaveCount(0);
  await page.getByRole('dialog').getByRole('button', { name: 'Đóng', exact: true }).click();
  await page.goto('/tu-thuoc');
  await page.getByRole('button', { name: 'Thêm thuốc', exact: true }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel('Tên thuốc').fill('QA regression item');
  await modal.getByLabel('Người sử dụng').fill('QA');
  await modal.getByLabel('Liều theo đơn đã được kê').fill('QA only');
  await modal.getByLabel('Giờ nhắc').fill('08:00');
  await modal.getByLabel('Số lượng còn').fill('1');
  await modal.getByLabel('Hướng dẫn theo đơn').fill('Not medicine; QA only');
  await modal.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(modal).toHaveCount(0);
  await page.goto('/nhat-ky-thuoc');
  const row = page.locator('.medication-row').filter({ hasText: 'QA regression item' });
  await row.getByRole('button', { name: 'Ghi nhận đã dùng', exact: true }).click();
  await expect(row.getByRole('button', { name: 'Đã ghi nhận', exact: true })).toBeVisible();
  await page.goto('/tu-thuoc');
  await expect(
    page
      .locator('.medicine-card')
      .filter({ hasText: 'QA regression item' })
      .getByRole('button', { name: 'Xóa thuốc QA regression item', exact: true }),
  ).toBeDisabled();
  await page.goto('/nhat-ky-thuoc');
  await page.getByLabel('Ngày theo dõi').fill('2026-12-03');
  await expect(page.locator('.log-overview')).toContainText('l\u01b0\u1ee3t ng\u00e0y 3/12/2026');
  await expect(page.locator('.log-overview')).not.toContainText('lượt hôm nay');
});

test('audit regression: saved doctors, read markers and staff account links', async ({ page }) => {
  await page.goto('/bac-si');
  const card = page.locator('.physician-card').first();
  await card.locator('.favorite-button').click();
  await expect(card.locator('.favorite-button')).toHaveAttribute('aria-label', 'Bỏ lưu bác sĩ');
  const doctorName = await card.locator('h3').innerText();
  await page.reload();
  await expect(
    page.locator('.physician-card').filter({ hasText: doctorName }).locator('.favorite-button'),
  ).toHaveAttribute('aria-label', 'Bỏ lưu bác sĩ');
  const favorites = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('antam.portal.local.v2')!).entries.filter(
      (e: { kind: string; data: Record<string, unknown> }) =>
        e.kind === 'preference' && e.data.favoriteDoctorId,
    ),
  );
  expect(
    new Set(favorites.map((e: { data: { favoriteDoctorId: string } }) => e.data.favoriteDoctorId))
      .size,
  ).toBe(favorites.length);
  await page.goto('/thong-bao');
  await page.getByRole('button', { name: 'Đánh dấu đã đọc', exact: true }).click();
  await expect(page.locator('.notification-bell i')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.notification-bell i')).toHaveCount(0);
  await role(page, 'reception');
  await page.goto('/tai-khoan');
  await expect(
    page.locator('.account-card a[href="/gia-dinh"],.account-card a[href="/ho-so-y-te"]'),
  ).toHaveCount(0);
});
test('audit regression: inactive facilities and invalid patient data', async ({ page }) => {
  await page.goto('/tong-quan');
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('antam.portal.local.v2')!);
    s.catalog.find((c: { id: string }) => c.id === 'an-tam-center').data.active = false;
    localStorage.setItem('antam.portal.local.v2', JSON.stringify(s));
  });
  await page.goto('/bac-si');
  await expect(page.locator('.physician-card').filter({ hasText: 'Nguyễn Ngọc Lan' })).toHaveCount(
    0,
  );
  await page.goto('/dat-lich');
  await expect(page.locator('.doctor-card').filter({ hasText: 'Nguyễn Ngọc Lan' })).toHaveCount(0);
  await page.goto('/tai-khoan');
  await expect(page.locator('input[type=date]')).toHaveAttribute('max', '2026-12-04');
  await page.goto('/tu-thuoc');
  await page.getByRole('button', { name: 'Thêm thuốc', exact: true }).click();
  const d = page.getByRole('dialog');
  await d.getByLabel('Tên thuốc').fill('   ');
  await d.getByLabel('Người sử dụng').fill('QA');
  await d.getByLabel('Liều theo đơn đã được kê').fill('Synthetic only');
  await d.getByLabel('Giờ nhắc').fill('08:00');
  await d.getByLabel('Hướng dẫn theo đơn').fill('Synthetic only');
  await d.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(d.getByRole('alert')).toContainText('Vui lòng nhập tên thuốc.');
  await expect(d).toBeVisible();
});

test('boundary regression: invalid doctor/member URLs require explicit recovery', async ({
  page,
}) => {
  for (const [query, heading, path] of [
    ['doctor=qa-does-not-exist', 'Không tìm thấy bác sĩ nhận lịch', '/bac-si'],
    ['doctor=', 'Không tìm thấy bác sĩ nhận lịch', '/bac-si'],
    ['member=qa-does-not-exist', 'Không tìm thấy hồ sơ người thân', '/gia-dinh'],
    ['member=', 'Không tìm thấy hồ sơ người thân', '/gia-dinh'],
  ]) {
    await page.goto('/dat-lich?' + query);
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    await expect(page.locator('.booking-layout')).toHaveCount(0);
    await page.locator('main a.button').click();
    await expect(page).toHaveURL(new RegExp(path + '$'));
  }
  await page.goto('/tong-quan');
  await page.evaluate(() => {
    const key = 'antam.portal.local.v2',
      s = JSON.parse(localStorage.getItem(key)!);
    s.catalog.find((c: { id: string }) => c.id === 'bs-lan').data.active = false;
    localStorage.setItem(key, JSON.stringify(s));
  });
  await page.goto('/dat-lich?doctor=bs-lan');
  await expect(
    page.getByRole('heading', { name: 'Không tìm thấy bác sĩ nhận lịch', exact: true }),
  ).toBeVisible();
});
test('boundary regression: valid linked doctor/member stay aligned after browser URL navigation', async ({
  page,
}) => {
  await page.goto('/gia-dinh');
  const member = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('antam.portal.local.v2')!).entries.find(
      (e: { kind: string; data: { relation: string } }) =>
        e.kind === 'family' && e.data.relation !== 'Bản thân',
    ),
  );
  expect(member).toBeTruthy();
  await page.goto('/dat-lich?doctor=bs-lan&member=' + member.id);
  await expect(page.locator('.selected-doctor strong')).toContainText('Nguyễn Ngọc Lan');
  await expect(page.locator('[name=patientName]')).toHaveValue(member.data.name);
  await expect(page.locator('.patient-choice input').nth(1)).toBeChecked();
  await page.evaluate((id) => {
    history.pushState(
      { ...history.state, idx: (history.state?.idx ?? 0) + 1 },
      '',
      '/dat-lich?doctor=bs-ha&member=' + id,
    );
    dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }, member.id);
  await expect(page.locator('.selected-doctor strong')).toContainText('Lê Thanh Hà');
  await expect(page.locator('[name=patientName]')).toHaveValue(member.data.name);
  await page.goBack();
  await expect(page.locator('.selected-doctor strong')).toContainText('Nguyễn Ngọc Lan');
});
test('boundary regression: local dose writes reject missing and future dates', async ({ page }) => {
  await page.goto('/nhat-ky-thuoc');
  const before = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem('antam.portal.local.v2')!).entries.filter(
        (e: { kind: string }) => e.kind === 'dose',
      ).length,
  );
  const dateInput = page.getByLabel('Ngày theo dõi');
  const selectedDate = await dateInput.inputValue();
  await dateInput.fill('');
  // The date picker already preserves its last valid value when cleared.
  await expect(dateInput).toHaveValue(selectedDate);
  await dateInput.fill('2030-01-01');
  await page.locator('.medication-row button').first().click();
  await expect(page.getByRole('alert')).toContainText('Ngày ghi nhận thuốc không hợp lệ');
  const after = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem('antam.portal.local.v2')!).entries.filter(
        (e: { kind: string }) => e.kind === 'dose',
      ).length,
  );
  expect(after).toBe(before);
});

test('pending lab recovery survives reload and safe closing without crossing accounts', async ({
  page,
}) => {
  await page.goto('/tong-quan');
  const requestId = await page.evaluate(() => {
    const key = 'antam.portal.local.v2';
    const state = JSON.parse(localStorage.getItem(key)!);
    const request = state.db.requests.find((r: { status: string }) => r.status === 'confirmed');
    state.profile = { ...state.profile, id: 'doctor-lan', role: 'doctor' };
    state.entries = state.entries.filter(
      (e: { kind: string; data: { requestId?: string } }) =>
        !(e.kind === 'checkin' && e.data.requestId === request.id),
    );
    state.entries.push({
      id: crypto.randomUUID(),
      kind: 'checkin',
      ownerId: 'local-patient',
      peerId: null,
      revision: 1,
      createdAt: new Date().toISOString(),
      data: { requestId: request.id, status: 'examining', queueNumber: 1 },
    });
    localStorage.setItem(key, JSON.stringify(state));
    sessionStorage.setItem(
      'antam.pendingLabUpload.v1:doctor-lan',
      JSON.stringify({
        ownerId: 'doctor-lan',
        filePath: 'doctor-lan/qa-pending.pdf',
        requestId: request.id,
      }),
    );
    return request.id as string;
  });
  await page.goto('/chuyen-mon/ho-so?request=' + requestId);
  await expect(page.getByRole('heading', { name: 'Tệp kết quả đang chờ kiểm tra' })).toBeVisible();
  await page.getByRole('button', { name: 'Thêm kết quả xét nghiệm' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Lưu thay đổi' })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Đóng và giữ tệp' }).click();
  await expect(dialog).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Tệp kết quả đang chờ kiểm tra' })).toBeVisible();
  await page.evaluate(() => {
    const key = 'antam.portal.local.v2';
    const state = JSON.parse(localStorage.getItem(key)!);
    state.profile.id = 'another-qa-doctor';
    localStorage.setItem(key, JSON.stringify(state));
  });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Tệp kết quả đang chờ kiểm tra' })).toHaveCount(0);
  expect(
    await page.evaluate(() => sessionStorage.getItem('antam.pendingLabUpload.v1:doctor-lan')),
  ).not.toBeNull();
});
