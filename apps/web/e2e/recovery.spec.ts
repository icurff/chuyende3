import { expect, test } from '@playwright/test';

const authUrl = 'http://127.0.0.1:54321/auth/v1/**';

test('sends a recovery request with the application reset URL', async ({ page }) => {
  let requestBody: unknown;
  let redirect: string | null = null;
  await page.route(authUrl, async (route) => {
    const request = route.request();
    if (new URL(request.url()).pathname.endsWith('/recover')) {
      requestBody = request.postDataJSON();
      redirect = new URL(request.url()).searchParams.get('redirect_to');
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/quen-mat-khau');
  await page.getByLabel('Địa chỉ email').fill('qa@example.test');
  await page.getByRole('button', { name: 'Gửi hướng dẫn khôi phục' }).click();
  await expect(page.getByText('Nếu địa chỉ email có tài khoản hợp lệ')).toBeVisible();
  expect(requestBody).toMatchObject({ email: 'qa@example.test' });
  expect(redirect).toBe('http://127.0.0.1:5175/dat-lai-mat-khau');
});

test('updates the password and signs out an established recovery session', async ({ page }) => {
  const user = {
    id: '00000000-0000-4000-8000-000000000001',
    aud: 'authenticated',
    email: 'qa@example.test',
  };
  const expiresAt = Math.floor(Date.now() / 1000) + 3600;
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const token = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: user.id, exp: expiresAt })}.test`;
  await page.addInitScript(
    ({ session }) => {
      localStorage.setItem('sb-127-auth-token', JSON.stringify(session));
    },
    {
      session: {
        access_token: token,
        refresh_token: 'test-refresh',
        expires_at: expiresAt,
        token_type: 'bearer',
        user,
      },
    },
  );
  let updatedPassword: unknown;
  let signedOut = false;
  await page.route(authUrl, async (route) => {
    const request = route.request();
    const pathname = new URL(request.url()).pathname;
    if (pathname.endsWith('/user') && request.method() === 'PUT') {
      updatedPassword = request.postDataJSON().password;
    }
    if (pathname.endsWith('/logout')) signedOut = true;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(user),
    });
  });
  await page.goto('/dat-lai-mat-khau');
  await page.getByLabel('Mật khẩu', { exact: true }).fill('test-new-password');
  await page.getByRole('button', { name: 'Cập nhật mật khẩu' }).click();
  await expect(page.getByText('Đã cập nhật mật khẩu. Hãy đăng nhập lại.')).toBeVisible();
  expect(updatedPassword).toBe('test-new-password');
  expect(signedOut).toBe(true);
});

test('shows Auth errors without claiming that recovery mail was sent', async ({ page }) => {
  await page.route(authUrl, async (route) => {
    await route.fulfill({
      status: 429,
      contentType: 'application/json',
      body: JSON.stringify({ code: 429, msg: 'Thử lại sau' }),
    });
  });
  await page.goto('/quen-mat-khau');
  await page.getByLabel('Địa chỉ email').fill('qa@example.test');
  await page.getByRole('button', { name: 'Gửi hướng dẫn khôi phục' }).click();
  await expect(page.getByText('Thử lại sau')).toBeVisible();
  await expect(page.getByText('Nếu địa chỉ email có tài khoản hợp lệ')).toBeHidden();
});

test('rejects missing and invalid email before contacting Auth', async ({ page }) => {
  let requests = 0;
  await page.route(authUrl, async (route) => {
    if (new URL(route.request().url()).pathname.endsWith('/recover')) requests++;
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/quen-mat-khau');
  await page.getByRole('button', { name: 'Gửi hướng dẫn khôi phục' }).click();
  const email = page.getByLabel('Địa chỉ email');
  await expect(email).toBeFocused();
  await email.fill('invalid');
  await page.getByRole('button', { name: 'Gửi hướng dẫn khôi phục' }).click();
  expect(await email.evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(false);
  expect(requests).toBe(0);
});

test('does not claim success when reset is opened without a recovery session', async ({ page }) => {
  await page.route(authUrl, async (route) => {
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/dat-lai-mat-khau');
  const password = page.getByLabel('Mật khẩu', { exact: true });
  await password.fill('1234567');
  await page.getByRole('button', { name: 'Cập nhật mật khẩu' }).click();
  expect(await password.evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(false);
  await password.fill('valid-password-123');
  await page.getByRole('button', { name: 'Cập nhật mật khẩu' }).click();
  await expect(page.getByText('Auth session missing!')).toBeVisible();
  await expect(page.getByText('Đã cập nhật mật khẩu. Hãy đăng nhập lại.')).toBeHidden();
});
