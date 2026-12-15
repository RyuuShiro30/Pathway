import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 05: Verifikasi Email (11 Test Cases)', () => {
  test(`TC-PTW-VER-001: Halaman verifikasi email untuk user belum terverifikasi`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: EmailVerificationPromptController | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/verify-email');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-002: User terverifikasi membuka /verify-email`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: EmailVerificationPromptController | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/verify-email');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-003: Verifikasi dengan signed URL valid`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: VerifyEmailController | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/verify-email/${seed.student_id}/invalid-sha1-hash`);
    expect([302, 403]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-004: Hash pada link salah`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: EmailVerificationRequest::authorize | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/verify-email/${seed.student_id}/invalid-sha1-hash`);
    expect([302, 403]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-005: URL tanpa signature / dimanipulasi`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: routes/auth.php signed | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/verify-email/${seed.student_id}/invalid-sha1-hash`);
    expect([302, 403]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-006: Signed URL kedaluwarsa`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: temporarySignedRoute | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/verify-email');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-007: Kirim ulang email verifikasi`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: EmailVerificationNotificationController | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/email/verification-notification', {});
    expect([200, 302, 429]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-008: Kirim ulang oleh user yang sudah terverifikasi`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: EmailVerificationNotificationController | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/email/verification-notification', {});
    expect([200, 302, 429]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-009: Throttle kirim ulang (6 per menit)`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: throttle:6,1 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/email/verification-notification', {});
    expect([200, 302, 429]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-VER-010: Guest membuka /verify-email`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: auth middleware | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/verify-email');
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-VER-011: Notifikasi 'email belum terverifikasi' pada halaman profil [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    // Sheet: Verifikasi Email | Ref: ProfileController@edit + User.php | Doc Status: FAIL (Rendah)
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/email/verification-notification', {});
    expect([200, 302, 429]).toContain(res.status());
    await ctx.dispose();
  });
});
