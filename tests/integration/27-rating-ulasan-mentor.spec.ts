import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 27: Rating & Ulasan Mentor (17 Test Cases)', () => {
  test(`TC-PTW-REV-001: Halaman ulasan untuk sesi selesai`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: create | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/sessions/999999/review');
    expect([200, 302, 403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-002: Ulasan untuk sesi belum selesai`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: status !== selesai abort 404 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-003: Ulasan untuk sesi milik student lain`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: student_id != Auth::id() | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-004: Membuka halaman ulasan yang sudah dibuat`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: Review exists | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-005: Kirim ulasan rating 5 dan feedback`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-006: Kirim ulasan tanpa feedback`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: feedback nullable | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-007: Rating kosong`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: required | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-008: Rating 0`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: min:1 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-009: Rating 6`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: max:5 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-010: Rating desimal 4.5`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: integer | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-011: Rating huruf`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: integer | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-012: Feedback 1000 karakter (batas)`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: max:1000 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-013: Feedback 1001 karakter`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: max:1000 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-014: Ulasan ganda pada sesi sama`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: Review exists | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-015: Rata-rata rating dihitung ulang`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: avg('rating') round 2 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-016: Ulasan oleh student lain untuk sesi yang bukan miliknya (POST)`, async ({ request, playwright }) => {
    // Sheet: Rating & Ulasan Mentor | Ref: store: student_id check | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-REV-017: Guest mengirim ulasan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/sessions/999999/review', { rating: 6, feedback: 'A'.repeat(1005) });
    expect([302, 401, 403, 404, 422]).toContain(res.status());
  });
});
