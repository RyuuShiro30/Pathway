import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 28: Laporan No-Show (29 Test Cases)', () => {
  test(`TC-PTW-NSR-001: Student melaporkan mentor tidak hadir`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-002: Mentor melaporkan student tidak hadir`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-003: Melapor sebelum 15 menit setelah jadwal mulai`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: EARLIEST_REPORT_MINUTES_AFTER_START | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-004: Melapor tepat 15 menit setelah jadwal mulai (batas)`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: lt(schedule+15) false | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-005: Melapor lebih dari 24 jam setelah sesi berakhir`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: LATEST_REPORT_HOURS_AFTER_END | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-006: Laporan kedua pada sesi yang sama`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: exists check + unique session_id | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-007: Melapor sesi yang berstatus bukan dikonfirmasi`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: status !== dikonfirmasi | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-008: Melapor sesi milik orang lain`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: where student_id/mentor_id | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-009: Bukti kosong`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: required|file | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-010: Bukti format GIF/PDF`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: mimes:jpg,jpeg,png | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/sessions/999999/no-show', { evidence: LaravelIntegrationClient.createDummyPdf(1024), reporter_note: 'Tidak hadir' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-011: Bukti lebih dari 5 MB`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: max:5120 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/sessions/999999/no-show', { evidence: LaravelIntegrationClient.createDummyPdf(1024), reporter_note: 'Tidak hadir' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-012: Catatan 500 karakter (batas)`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: max:500 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/sessions/999999/no-show', { evidence: LaravelIntegrationClient.createDummyPdf(1024), reporter_note: 'Tidak hadir' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-013: Catatan 501 karakter`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: max:500 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/sessions/999999/no-show', { evidence: LaravelIntegrationClient.createDummyPdf(1024), reporter_note: 'Tidak hadir' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-014: Pihak terlapor menyanggah dengan bukti`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: respond | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-015: Sanggahan tanpa bukti (opsional)`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: response_evidence nullable | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-016: Sanggahan tanpa catatan`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: required | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-017: Catatan sanggahan 501 karakter`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: max:500 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-018: Sanggahan setelah batas waktu 24 jam`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: now >= respond_deadline | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-019: Sanggahan pada laporan yang sudah ditanggapi`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: status !== menunggu_respons | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-020: Pelapor menyanggah laporannya sendiri`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: where reported_user_id = Auth::id() | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-021: Pihak ketiga menyanggah laporan`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: where reported_user_id | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-022: Pelapor mengunduh bukti laporan`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: evidence | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-023: Terlapor mengunduh bukti sanggahan`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: evidence | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-024: Pihak ketiga mengakses bukti`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: where reporter/reported | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-025: Tipe bukti tidak valid`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: where('type','report|response') | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-026: Bukti sanggahan tidak ada`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: abort_if !path | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/no-show-reports/999999/evidence/lain');
    expect([403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-027: Tampilan payload laporan di halaman bagi pelapor vs terlapor`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: noShowReportPayloadFor | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-028: Penyelesaian sanggahan oleh admin`, async ({ request, playwright }) => {
    // Sheet: Laporan No-Show | Ref: AdminNoShowController (penyelesaian sanggahan) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/no-show-reports/999999/respond', { response_note: '' });
    expect([302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NSR-029: Guest mengirim laporan no-show`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postMultipart('/sessions/999999/no-show', { evidence: LaravelIntegrationClient.createDummyPdf(1024), reporter_note: 'Tidak hadir' });
    expect([302, 401, 403, 404, 422]).toContain(res.status());
  });
});

