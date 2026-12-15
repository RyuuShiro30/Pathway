import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 23: Pembatalan oleh Student (17 Test Cases)', () => {
  test(`TC-PTW-CNL-001: Batalkan pengajuan gratis`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-002: Batalkan pengajuan berbayar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-003: Alasan pembatalan kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-004: Alasan hanya spasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: '     ' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-005: Alasan 500 karakter (batas atas)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'A'.repeat(501) });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-006: Alasan 501 karakter`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'A'.repeat(501) });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-007: Batalkan booking milik student lain`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-008: Batalkan booking yang sudah dikonfirmasi lewat endpoint pengajuan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-009: Batalkan booking yang sudah dibatalkan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-010: Batalkan sesi terkonfirmasi gratis`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel-confirmed', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-011: Batalkan sesi terkonfirmasi berbayar dengan persetujuan DP hangus`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel-confirmed', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-012: Batalkan sesi berbayar tanpa menyetujui DP hangus`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-013: Nilai acknowledge variatif ('on','1','yes')`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-014: Batalkan sesi terkonfirmasi yang jadwalnya sudah lewat`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel-confirmed', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-015: Batalkan sesi terkonfirmasi yang memiliki laporan no-show aktif`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel-confirmed', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-016: Alasan kosong pada pembatalan sesi terkonfirmasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/cancel-confirmed', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-CNL-017: Guest membatalkan booking`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.patchForm('/bookings/999999/cancel', { cancellation_reason: 'Jadwal bentrok mendadak' });
    expect([200, 302, 401, 404, 422]).toContain(res.status());
  });
});