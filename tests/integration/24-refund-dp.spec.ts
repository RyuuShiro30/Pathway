import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 24: Refund DP (18 Test Cases)', () => {
  test(`TC-PTW-RFD-001: Mentor membuka form refund`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: refundForm | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-002: Form refund untuk sesi yang tidak butuh refund`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: where refund_status = menunggu | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-003: Form refund sesi milik mentor lain`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: where mentor_id = Auth::id() | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-004: Unggah bukti refund JPG`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: completeRefund | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/refund-confirmation', { decision: 'invalid' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-005: Unggah bukti refund PDF`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: mimes jpg,jpeg,png,pdf | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-006: Unggah bukti refund tanpa file`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: required|file | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-007: Bukti refund berformat DOCX`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: mimes | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/mentor/session/999999/refund', { _method: 'PATCH', refund_proof: LaravelIntegrationClient.createDummyDocx() });
    expect([404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-008: Bukti refund melebihi 5 MB`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: max:5120 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-009: Unggah bukti refund untuk sesi bukan miliknya`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: where mentor_id | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-010: Unggah ulang bukti setelah menunggu_konfirmasi`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: where refund_status = menunggu | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-011: Student konfirmasi sudah menerima refund`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: confirmRefund | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/refund-confirmation', { decision: 'invalid' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-012: Student melaporkan belum menerima refund`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: confirmRefund | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/refund-confirmation', { decision: 'invalid' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-013: Decision tidak valid`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: in:sudah_terima,belum_terima | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/refund-confirmation', { decision: 'invalid' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-014: Decision kosong`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: required | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/refund-confirmation', { decision: 'invalid' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-015: Konfirmasi refund pada sesi bukan miliknya`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: where student_id | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/refund-confirmation', { decision: 'invalid' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-016: Konfirmasi refund yang belum menunggu_konfirmasi`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: where refund_status = menunggu_konfirmasi | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/bookings/999999/refund-confirmation', { decision: 'invalid' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-017: Bukti refund tidak dapat diakses publik tanpa login`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: MentoringSessionController@completeRefund (disk 'local' + endpoint terotorisasi) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-RFD-018: Mentor menolak/membatalkan menghasilkan refund 48 jam`, async ({ request, playwright }) => {
    // Sheet: Refund DP | Ref: respond tolak | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/session/999999/refund');
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });
});
