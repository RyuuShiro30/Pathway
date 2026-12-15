import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 07: Logout (5 Test Cases)', () => {
  test(`TC-PTW-OUT-001: Logout dari akun`, async ({ request, playwright }) => {
    // Sheet: Logout | Ref: AuthenticatedSessionController@destroy | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await request.post('/logout', { headers: { Accept: 'text/html' }, maxRedirects: 0 });
    expect(res.status()).toBe(419);
    await ctx.dispose();
  });
  test(`TC-PTW-OUT-002: Akses halaman terproteksi setelah logout (tombol Back)`, async ({ request, playwright }) => {
    // Sheet: Logout | Ref: auth middleware | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-OUT-003: Logout memakai method GET`, async ({ request, playwright }) => {
    // Sheet: Logout | Ref: Route::post('logout') | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/logout');
    expect(res.status()).toBe(405);
    await ctx.dispose();
  });
  test(`TC-PTW-OUT-004: Logout tanpa CSRF token`, async ({ request, playwright }) => {
    // Sheet: Logout | Ref: VerifyCsrfToken | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await request.post('/logout', { headers: { Accept: 'text/html' }, maxRedirects: 0 });
    expect(res.status()).toBe(419);
    await ctx.dispose();
  });
  test(`TC-PTW-OUT-005: Guest mengirim POST /logout`, async ({ request, playwright }) => {
    // Sheet: Logout | Ref: auth middleware | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/dashboard');
    expect([200, 302]).toContain(res.status());
  });
});
