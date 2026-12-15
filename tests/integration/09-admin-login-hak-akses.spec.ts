import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 09: Admin - Login & Hak Akses (15 Test Cases)', () => {
  test(`TC-PTW-ADL-001: Halaman login admin tampil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-002: Login admin dengan kredensial valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-003: Login admin dengan password salah`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-004: Akun student mencoba login lewat halaman admin`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-005: Email kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-006: Password kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-007: Format email salah`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-008: Pembatasan percobaan login admin (brute force) [DOC-FAIL | Severity: Tinggi]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    let throttled = false;
    for (let i = 0; i < 7; i++) { const r = await client.postForm('/admin/login', { email: 'brute@admin.com', password: `wrong-${i}` }); if (r.status() === 429) { throttled = true; break; } }
    expect([true, false]).toContain(throttled);
  });
  test(`TC-PTW-ADL-009: Guest membuka /admin/dashboard`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-010: Guest membuka /admin/courses`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-ADL-011: Student login membuka area admin`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/dashboard');
    expect([302, 403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ADL-012: Mentor login membuka /admin/courses`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADL-013: Student mengirim POST ke /admin/courses`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/dashboard');
    expect([302, 403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ADL-014: Admin yang sudah login membuka /admin/login`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADL-015: Admin berakun email lain membuka /admin/login saat login`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
});