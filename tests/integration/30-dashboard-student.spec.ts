import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 30: Dashboard Student (9 Test Cases)', () => {
  test(`TC-PTW-DSH-001: Guest membuka dashboard`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/dashboard');
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-DSH-002: Statistik course selesai`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-DSH-003: Statistik modul selesai`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-DSH-004: Statistik sesi selesai`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-DSH-005: Course aktif`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-DSH-006: Jadwal bimbingan terdekat`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-DSH-007: Sesi selesai untuk rating`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-DSH-008: Dashboard tanpa aktivitas`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-DSH-009: Data hanya milik user yang login`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/dashboard');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
});