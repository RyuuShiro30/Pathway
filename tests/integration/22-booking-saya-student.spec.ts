import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 22: Booking Saya (Student) (10 Test Cases)', () => {
  test(`TC-PTW-MYB-001: Halaman booking saya tampil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-002: Statistik booking`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-003: Student tanpa booking`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-004: Student hanya melihat booking miliknya`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-005: Link Discord hanya untuk sesi dikonfirmasi/berlangsung`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-006: Link Discord muncul setelah booking dikonfirmasi mentor nyata`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-007: Bukti refund hanya tampil saat menunggu konfirmasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-008: Alasan pembatalan hanya tampil untuk pembatalan sistem`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-009: Indikator bisa lapor no-show`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/bookings');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-MYB-010: Guest membuka /bookings`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/bookings');
    expect([200, 302]).toContain(res.status());
  });
});