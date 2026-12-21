import { expect, test } from '@playwright/test';
test.setTimeout(120_000);
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-04T02:00:00Z'));
});
test('home supporting text stays readable and actions fit their cards', async ({ page }, info) => {
  await page.goto('/tong-quan');
  await expect(page.locator('.health-hero')).toBeVisible();
  await page.screenshot({ path: info.outputPath('home.png'), fullPage: true });
  for (const selector of [
    '.hero-kicker',
    '.hero-small',
    '.quick-action strong',
    '.quick-action small',
  ]) {
    const sizes = await page
      .locator(selector)
      .evaluateAll((nodes) =>
        nodes
          .filter((n) => (n as HTMLElement).offsetHeight > 0)
          .map((n) => parseFloat(getComputedStyle(n).fontSize)),
      );
    // Repair target for these components; not a WCAG font-size threshold.
    expect(sizes.length, selector).toBeGreaterThan(0);
    expect(Math.min(...sizes), selector).toBeGreaterThanOrEqual(12);
  }
  await page.locator('.hero-small').scrollIntoViewIfNeeded();
  expect(
    await page.locator('.hero-small').evaluate((n) => {
      const r = n.getBoundingClientRect();
      return n.contains(document.elementFromPoint(r.x + r.width * 0.9, r.y + r.height / 2));
    }),
  ).toBe(true);
  for (const card of await page.locator('.quick-action').all())
    expect(await card.evaluate((n) => n.scrollWidth <= n.clientWidth + 1)).toBe(true);
});
test('patient route matrix fits normal view and desktop zoom viewport equivalent', async ({
  page,
}, info) => {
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
  const results = [];
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const zoom of info.project.name === 'desktop' ? [1, 2] : [1]) {
    // Layout equivalent only: actual browser zoom changes the CSS viewport.
    // CSS zoom alone does not change media queries and is not a browser-zoom test.
    if (zoom === 2) await page.setViewportSize({ width: 720, height: 500 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('main h1')).toBeVisible();
      const actual = await page.evaluate(() => ({
        width: innerWidth,
        scroll: document.documentElement.scrollWidth,
      }));
      results.push({ route, zoom, ...actual });
      expect
        .soft(actual.scroll, route + ' viewportScale=' + zoom)
        .toBeLessThanOrEqual(actual.width + 1);
      if (['/tong-quan', '/bac-si', '/dat-lich'].includes(route))
        await page.screenshot({
          path: info.outputPath(route.slice(1) + '-zoom-' + zoom + '.png'),
          fullPage: true,
        });
    }
  }
  await info.attach('route-matrix', {
    body: JSON.stringify(results),
    contentType: 'application/json',
  });
  expect(errors).toEqual([]);
});
test('catalog keeps long Vietnamese names and specialty text inside the card', async ({
  page,
}, info) => {
  await page.goto('/tong-quan');
  await page.evaluate(() => {
    const key = 'antam.portal.local.v2';
    const s = JSON.parse(localStorage.getItem(key)!);
    const d = s.catalog.find((item: { id: string }) => item.id === 'bs-lan');
    d.data.name = 'ThS.BS. Nguyễn Thị Hoàng Phương Thảo';
    d.data.specialty = 'Nội tổng quát và chăm sóc sức khỏe người cao tuổi';
    localStorage.setItem(key, JSON.stringify(s));
  });
  await page.goto('/bac-si');
  const card = page
    .locator('.physician-card')
    .filter({ hasText: 'ThS.BS. Nguyễn Thị Hoàng Phương Thảo' });
  await expect(card).toBeVisible();
  await page.screenshot({ path: info.outputPath('long-name.png'), fullPage: true });
  expect(await card.evaluate((n) => n.scrollWidth <= n.clientWidth + 1)).toBe(true);
  await expect(card.getByRole('link', { name: /Đặt lịch/ })).toBeVisible();
});

test('doctor details match catalog identity facility specialty and reference fee', async ({
  page,
}) => {
  await page.goto('/tong-quan');
  const expected = await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('antam.portal.local.v2')!);
    const d = s.catalog.find((c: { id: string }) => c.id === 'bs-lan').data;
    const f = s.catalog.find((c: { id: string }) => c.id === d.facilityId).data;
    return { name: d.name, specialty: d.specialty, facility: f.name, fee: d.fee };
  });
  await page.goto('/bac-si/bs-lan');
  const hero = page.locator('.doctor-profile-hero');
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText(expected.name);
  await expect(hero.locator('.specialty')).toHaveText(expected.specialty);
  await expect(hero.locator('.profile-credentials')).toContainText(expected.facility);
  await expect(hero.locator('.doctor-fee strong')).toHaveText(
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(expected.fee),
  );
  await expect(hero.getByRole('link', { name: 'Đặt lịch với bác sĩ' })).toHaveAttribute(
    'href',
    '/dat-lich?doctor=bs-lan',
  );
});
test('changing doctor or date clears selected slot and preserves contact and patient', async ({
  page,
}) => {
  await page.goto('/dat-lich?member=family-mother');
  await page.locator('[name=contactName]').fill('QA Liên hệ');
  await page.locator('[name=phone]').fill('QA-CONTACT');
  const patient = await page.locator('[name=patientName]').inputValue();
  await page.getByRole('button', { name: '09:30', exact: true }).click();
  await expect(page.locator('.slot[aria-pressed=true]')).toHaveCount(1);
  await page.locator('.doctor-card').nth(1).click();
  await expect(page.locator('.slot[aria-pressed=true]')).toHaveCount(0);
  await page.locator('.slot:not([disabled])').first().click();
  await page.locator('.date-button').nth(1).click();
  await expect(page.locator('.slot[aria-pressed=true]')).toHaveCount(0);
  await expect(page.locator('[name=contactName]')).toHaveValue('QA Liên hệ');
  await expect(page.locator('[name=phone]')).toHaveValue('QA-CONTACT');
  await expect(page.locator('[name=patientName]')).toHaveValue(patient);
  await expect(page.getByLabel('Chọn hồ sơ người thân')).toHaveValue('family-mother');
});
test('confirmed appointment downloads the exact displayed QR PNG', async ({ page }) => {
  await page.goto('/tong-quan');
  const request = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('antam.portal.local.v2')!).db.requests.find(
      (r: { status: string }) => r.status === 'confirmed',
    ),
  );
  await page.goto('/phieu-hen/' + request.id);
  const image = page.locator('.ticket-qr');
  await expect(image).toBeVisible();
  await expect(page.locator('.ticket-facts')).toContainText(request.confirmedTime);
  const src = (await image.getAttribute('src'))!;
  const pending = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Tải mã QR' }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('phieu-hen-' + request.id + '.png');
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const actual = Buffer.concat(chunks);
  expect(actual.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(actual.equals(Buffer.from(src.split(',')[1], 'base64'))).toBe(true);
});
test('family dialog has an accessible title traps keyboard focus and closes with Escape', async ({
  page,
}) => {
  await page.goto('/gia-dinh');
  const trigger = page.getByRole('button', { name: 'Thêm thành viên', exact: true });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Thêm thành viên' });
  await expect(dialog).toBeVisible();
  for (let n = 0; n < 12; n++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
