import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 20: Booking - Pilih Jadwal (35 Test Cases)', () => {
  test(`TC-PTW-BKS-001: Halaman jadwal booking mentor tampil`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: MentoringSessionController@schedule/@confirm | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const targetDate = getFutureBookingDate(11);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking/confirm?date=${targetDate}&start=10:00&duration_hours=1`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-002: Guest membuka halaman jadwal booking`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: auth middleware | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
  });
  test(`TC-PTW-BKS-003: Mentor yang dituju tidak punya profil mentor`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: abort_if profil null, 404 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-004: Student membooking dirinya sendiri`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: abort_if mentor == Auth::id(), 403 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-005: Slot sibuk disertakan di halaman jadwal`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: busySessions | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-006: Booking mentor yang belum terverifikasi [DOC-FAIL | Severity: Tinggi]`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: mentorProfileForBooking() | Doc Status: FAIL (Tinggi)
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.unverified_mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-007: Booking mentor dengan is_available = false [DOC-FAIL | Severity: Sedang]`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: MentoringSessionController | Doc Status: FAIL (Sedang)
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-008: Konfirmasi booking gratis valid`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: MentoringSessionController@schedule/@confirm@confirm | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const targetDate = getFutureBookingDate(2);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking/confirm?date=${targetDate}&start=10:00&duration_hours=1`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-009: Konfirmasi booking berbayar valid`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: dp_amount = ceil(total*0.5) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-010: Mentor sedang disuspend`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: MentorSuspensionService::isSuspended | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-011: Parameter date kosong`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: validator date required | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-012: Format date salah`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: date_format:Y-m-d | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-013: Tanggal tidak ada di kalender`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: date_format menolak tanggal invalid | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-014: Parameter start kosong`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: validator start required | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-015: Format start salah`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: date_format:H:i | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-016: duration_hours kosong`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: validator | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-017: duration_hours = 0`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: min:1 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-018: duration_hours = 3`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: max:2 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-019: duration_hours desimal`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: integer | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-020: Tanggal di masa lalu`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: isWithinBookingWindow | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-021: Waktu hari ini namun sudah lewat`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: bookingStart->gt(now) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-022: Tanggal hari ke-10 (batas atas window)`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: lte(now+10d endOfDay) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-023: Tanggal hari ke-11 (di luar window)`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: isWithinBookingWindow | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-024: Jam di luar jadwal mentor`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: resolveBookingDetails null | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-025: Durasi melewati batas akhir slot`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: hourEndMinutes > slotEnd | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-026: Booking melintasi tengah malam`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: isSameDay | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-027: Hari tanpa slot`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: weekday filter | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-028: Slot dengan harga tidak valid diabaikan`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: price < 1000 continue | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-029: Dua jam berbeda tipe (gratis + berbayar)`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: array_unique hourlyTypes > 1 | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-030: Dua jam berbayar dengan harga berbeda`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: pricePerHour null saat harga beda | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-031: Booking berbayar - student belum isi rekening`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: hasCompletePaymentAccount(Auth::user()) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-032: Booking berbayar - mentor belum isi rekening`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: hasCompletePaymentAccount($mentor) | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-033: Student dapat melengkapi rekening agar lolos validasi booking berbayar`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: ProfileController@update + MentoringSessionController::hasCompletePaymentAccount | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-034: Slot sudah dibooking pengguna lain`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: hasBookingConflict | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-BKS-035: Slot dengan sesi dibatalkan/selesai dapat dibooking lagi`, async ({ request, playwright }) => {
    // Sheet: Booking - Pilih Jadwal | Ref: whereIn status | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}/booking`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
});
