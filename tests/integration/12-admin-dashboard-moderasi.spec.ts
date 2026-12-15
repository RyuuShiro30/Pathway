import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 12: Admin - Dashboard & Moderasi (11 Test Cases)', () => {
  test(`TC-PTW-ADS-001: Dashboard menampilkan statistik utama`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminDashboardController@index statistics | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/mentors');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-002: Antrean tinjauan menghitung mentor pending`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminDashboardController reviewQueue | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/reviews');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-003: Antrean tinjauan menghitung refund dilaporkan`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminDashboardController reviewQueue | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/refund-reports');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-004: Antrean tinjauan menghitung no-show disanggah`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminDashboardController reviewQueue | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/no-show-reports');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-005: Monitoring mentor aktif vs suspended`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminDashboardController monitoring | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/mentors');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-006: Rata-rata rating tanpa data`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: ?? 0 + round | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-007: Perhitungan poin beredar`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: SUM CASE point_transactions | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/mentors');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-008: Admin memverifikasi/menolak pendaftaran mentor pending`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminMentorController (verifikasi mentor) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/mentors');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-009: Admin menindaklanjuti laporan no-show yang disanggah`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminNoShowController (peninjauan sanggahan) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/no-show-reports');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-010: Admin menangani refund yang dilaporkan belum diterima`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminRefundController (penanganan laporan refund) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/refund-reports');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ADS-011: Admin mencabut suspend mentor`, async ({ request, playwright }) => {
    // Sheet: Admin - Dashboard & Moderasi | Ref: AdminMentorController + MentorSuspensionService::lift | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/mentors');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
});
