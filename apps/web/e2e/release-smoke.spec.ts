import { expect, test } from '@playwright/test';

const routes = [
  { path: '/dang-nhap', heading: 'Chào mừng bạn trở lại' },
  { path: '/quen-mat-khau', heading: 'Bạn quên mật khẩu?' },
  { path: '/dat-lai-mat-khau', heading: 'Tạo mật khẩu mới' },
  { path: '/tong-quan', heading: null },
];

for (const route of routes) {
  test(`public route and reload: ${route.path}`, async ({ page, baseURL }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const expectedOrigin = new URL(baseURL!).origin;

    async function verifyNavigation(response: Awaited<ReturnType<typeof page.goto>>) {
      expect(response, 'Không nhận được HTTP response').not.toBeNull();
      expect(response!.status(), 'HTTP response không thành công').toBe(200);
      expect(
        new URL(page.url()).origin,
        'Đã chuyển sang domain khác; kiểm tra SSO hoặc redirect',
      ).toBe(expectedOrigin);
      expect(new URL(page.url()).pathname).toBe(route.path);
      const heading = page.locator('main h1').last();
      await expect(heading).toBeVisible();
      if (route.heading) await expect(heading).toHaveText(route.heading);
    }

    await verifyNavigation(await page.goto(route.path));
    await verifyNavigation(await page.reload());
    expect(errors, 'Ứng dụng phát sinh lỗi JavaScript').toEqual([]);
  });
}
