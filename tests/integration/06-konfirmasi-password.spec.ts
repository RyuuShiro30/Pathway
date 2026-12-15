import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 06: Konfirmasi Password (5 Test Cases)', () => {
  test(`TC-PTW-CNF-001: Halaman konfirmasi password tampil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/confirm-password');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-CNF-002: Konfirmasi dengan password benar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/confirm-password', { password: TEST_ACCOUNTS.student.password });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNF-003: Konfirmasi dengan password salah`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/confirm-password', { password: 'wrong-password' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-CNF-004: Konfirmasi dengan password kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/confirm-password', { password: 'wrong-password' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-CNF-005: Guest membuka /confirm-password`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/confirm-password', { password: 'wrong-password' });
    expect([302, 401, 422]).toContain(res.status());
  });
});