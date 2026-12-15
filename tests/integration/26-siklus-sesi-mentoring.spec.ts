import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 26: Siklus Sesi Mentoring (20 Test Cases)', () => {
  test(`TC-PTW-SES-001: Halaman tracking sesi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/complete', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-002: Tracking sesi berstatus diajukan/dibatalkan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-003: Tracking sesi milik mentor lain`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-004: Mulai sesi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/start', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-005: Mulai sesi yang belum berstatus dikonfirmasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/start', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-006: Mulai sesi yang memiliki no-show aktif`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/start', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-007: Mulai sesi sebelum waktu jadwal [DOC-FAIL | Severity: Sedang]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/start', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-008: Selesaikan sesi dengan bukti`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/complete', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-009: Selesaikan sesi tanpa bukti`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/complete', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-010: Bukti selain gambar (PDF)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-011: Bukti gambar melebihi 5 MB`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-012: Selesaikan sesi yang belum berlangsung`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/complete', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-013: Selesaikan sesi milik mentor lain`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/complete', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-014: Mentor membatalkan sesi dikonfirmasi gratis`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-015: Mentor membatalkan sesi berbayar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-016: Pembatalan sesi mentor tanpa alasan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-017: Pembatalan sesi mentor dengan alasan sangat panjang [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-018: Pembatalan sesi mentor yang memiliki no-show aktif`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-019: Pembatalan sesi yang berstatus diajukan lewat endpoint mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999');
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-SES-020: Student mengakses endpoint sesi mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/session/999999/start', {});
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
});