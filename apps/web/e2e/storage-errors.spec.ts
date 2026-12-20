import { expect, test } from '@playwright/test';

const ownerId = '00000000-0000-4000-8000-000000000001';
const filePath = ownerId + '/qa-result.pdf';

async function prepare(page: import('@playwright/test').Page, failure: 'response' | 'network') {
  const expiresAt = Math.floor(Date.now() / 1000) + 3600;
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const user = { id: ownerId, aud: 'authenticated', email: 'qa@example.test' };
  await page.addInitScript(
    ({ user, token, expiresAt }) => {
      localStorage.setItem(
        'sb-127-auth-token',
        JSON.stringify({
          user,
          access_token: token,
          refresh_token: 'test-refresh',
          expires_at: expiresAt,
          token_type: 'bearer',
        }),
      );
    },
    {
      user,
      expiresAt,
      token:
        encode({ alg: 'HS256', typ: 'JWT' }) +
        '.' +
        encode({ sub: ownerId, exp: expiresAt }) +
        '.test',
    },
  );
  let attempts = 0;
  await page.route('http://127.0.0.1:54321/**', async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    if (path.startsWith('/storage/v1/object/sign/')) {
      attempts++;
      if (attempts === 1) {
        if (failure === 'network') return route.abort('failed');
        return route.fulfill({
          status: 503,
          contentType: 'application/json',
          body: JSON.stringify({
            message: 'QA signed URL unavailable',
            statusCode: '503',
            error: 'Service Unavailable',
          }),
        });
      }
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          signedURL: '/object/sign/medical-documents/' + filePath + '?token=synthetic-test-token',
        }),
      });
    }
    let body: unknown = [];
    if (path === '/auth/v1/user') body = user;
    if (path === '/rest/v1/portal_profiles')
      body = { id: ownerId, display_name: 'QA patient', phone: '', role: 'patient', metadata: {} };
    if (path === '/rest/v1/portal_entries')
      body = [
        {
          id: 'qa-lab',
          kind: 'lab',
          owner_id: ownerId,
          peer_id: null,
          revision: 1,
          created_at: '2026-12-01T00:00:00Z',
          data: { title: 'QA lab result', filePath },
        },
        {
          id: 'qa-no-file',
          kind: 'lab',
          owner_id: ownerId,
          peer_id: null,
          revision: 1,
          created_at: '2026-12-01T00:00:00Z',
          data: { title: 'QA result without attachment' },
        },
      ];
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(body),
    });
  });
  return () => attempts;
}

for (const failure of ['response', 'network'] as const) {
  test(
    'signed URL ' + failure + ' failure offers retry without claiming the file is absent',
    async ({ page }) => {
      const attempts = await prepare(page, failure);
      await page.goto('/ket-qua');
      const row = page.locator('.lab-row').filter({ hasText: 'QA lab result' });
      await row.getByRole('button', { name: 'Xem kết quả' }).click();
      const viewer = page.locator('.file-viewer');
      await expect(viewer.getByRole('button', { name: 'Thử lại', exact: true })).toBeVisible();
      await expect(viewer.getByText('Chưa có tệp đính kèm')).toBeHidden();
      await expect(viewer.getByRole('link', { name: 'Mở tệp kết quả' })).toBeHidden();
      await viewer.getByRole('button', { name: 'Thử lại', exact: true }).click();
      await expect(viewer.getByRole('link', { name: 'Mở tệp kết quả' })).toHaveAttribute(
        'href',
        /medical-documents\/.*qa-result\.pdf/,
      );
      await expect(viewer.getByRole('button', { name: 'Thử lại', exact: true })).toBeHidden();
      expect(attempts()).toBe(2);
      await page
        .locator('.lab-row')
        .filter({ hasText: 'QA result without attachment' })
        .getByRole('button', { name: 'Xem kết quả' })
        .click();
      await expect(viewer.getByText('Chưa có tệp đính kèm')).toBeVisible();
      await expect(viewer.getByRole('button', { name: 'Thử lại', exact: true })).toBeHidden();
    },
  );
}
