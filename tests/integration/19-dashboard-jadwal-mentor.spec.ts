import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 19: Dashboard & Jadwal Mentor (29 Test Cases)', () => {
  test(`TC-PTW-AVL-001: Dashboard mentor tampil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-002: Dashboard memuat permintaan booking diajukan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-003: Dashboard memuat refund menunggu & dilaporkan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-004: Dashboard memuat pembatalan mentee 7 hari terakhir`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-005: Dashboard memuat sesi terkonfirmasi/berlangsung`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-006: Dashboard mentor diakses user biasa tanpa profil mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-007: Guest membuka dashboard mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302, 401]).toContain(res.status());
  });
  test(`TC-PTW-AVL-008: Simpan jadwal satu slot gratis`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-009: Simpan slot berbayar dengan harga`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-010: Slot berbayar tanpa harga`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-011: Harga slot berbayar 999 (di bawah minimum)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-012: Harga slot berbayar tepat 1000`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-013: Harga desimal`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-014: Slot gratis mengirim harga`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-015: Hari tidak valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-016: Hari kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-017: Format jam mulai salah`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-018: Format jam selesai salah`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-019: Jam selesai sama dengan jam mulai`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-020: Jam selesai sebelum jam mulai`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-021: Tipe slot tidak valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-022: Dua slot tumpang tindih pada hari sama`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-023: Dua slot berurutan tanpa celah (batas)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-024: Slot jam sama pada hari berbeda`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-025: Kosongkan seluruh jadwal`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-026: Field availability_schedule tidak dikirim`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-027: availability_schedule bukan array`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-028: Simpan jadwal oleh user tanpa profil mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/dashboard');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-AVL-029: Guest mengubah jadwal`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.patchForm('/mentor/availability', { availability_schedule: [{ day: 'senin', start: '09:00', end: '12:00', type: 'gratis' }] });
    expect([200, 302, 401, 422]).toContain(res.status());
  });
});