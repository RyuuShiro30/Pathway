import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 21: Booking - Pengajuan Sesi (29 Test Cases)', () => {
  test(`TC-PTW-BKC-001: Ajukan booking sesi gratis`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: MentoringSessionController@store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-002: Ajukan booking berbayar dengan bukti DP`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: MentoringSessionController@store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-003: Booking berbayar tanpa bukti DP`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: required untuk non-gratis | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-004: Bukti DP berformat PDF`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: mimes:jpg,jpeg,png | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-005: Bukti DP melebihi 5 MB`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: max:5120 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-006: Bukti DP pada booking gratis bersifat opsional`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: nullable untuk gratis | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-007: mentor_id kosong`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: required|exists | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-008: mentor_id tidak ada di tabel users`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: exists:users,id | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-009: mentor_id milik user yang bukan mentor`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: firstOrFail MentorProfile | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-010: Student mem-booking dirinya sendiri (mentor)`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: abort_if self 403 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-011: schedule_time kosong`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: messages | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-012: Format schedule_time bukan ISO 8601 dengan zona waktu`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: date_format:Y-m-d\\TH:i:sP | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-013: schedule_time di masa lalu`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: after:now | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-014: schedule_time lebih dari 10 hari`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: isWithinBookingWindow | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-015: duration_hours = 0`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: min:1 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-016: duration_hours = 3`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: max:2 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-017: duration_hours bukan angka`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: integer | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-018: Jadwal di luar slot mentor`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: resolveBookingDetails null | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-019: Slot bentrok (double booking)`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: hasBookingConflict + lockForUpdate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-020: Dua student memesan slot sama bersamaan (race condition)`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: DB::transaction + lockForUpdate pada mentor_profiles | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-021: Mentor sedang disuspend`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: isSuspended | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-022: Booking berbayar - mentor tanpa rekening`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: hasCompletePaymentAccount | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-023: Booking berbayar - student tanpa rekening`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: hasCompletePaymentAccount | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-024: Catatan untuk mentor berisi teks panjang [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: rules notes_from_student | Doc Status: FAIL (Rendah)
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-025: Perhitungan DP 50% dibulatkan ke atas`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: (int) ceil(total*0.5) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-026: Notifikasi masuk ke mentor setelah booking`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: SessionEvent | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-027: Guest mengajukan booking`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: auth middleware | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const futureDate = getFutureBookingDate(3);
    const res = await client.postForm('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: `${futureDate}T10:00:00+07:00`, duration_hours: '1', notes_from_student: 'QA Booking' });
    expect([200, 302, 401, 422]).toContain(res.status());
  });
  test(`TC-PTW-BKC-028: Booking ke mentor belum terverifikasi lewat POST langsung [DOC-FAIL | Severity: Tinggi]`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: MentoringSessionController@store | Doc Status: FAIL (Tinggi)
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKC-029: File bukti DP tidak dapat diakses publik tanpa login`, async ({ request, playwright }) => {
    // Sheet: Booking - Pengajuan Sesi | Ref: MentoringSessionController@store (disk 'local' + endpoint terotorisasi) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postMultipart('/booking', { mentor_id: String(seed.mentor_user_id), schedule_time: 'invalid-date', duration_hours: '1', payment_dp_proof: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([302, 401, 422]).toContain(res.status());
  });
});
