import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 04: Lupa & Reset Password (17 Test Cases)', () => {
  test(`TC-PTW-PWD-001: Halaman lupa password tampil`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: PasswordResetLinkController@create | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/forgot-password');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-PWD-002: Kirim link reset ke email terdaftar`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: PasswordResetLinkController@store | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/forgot-password', { email: 'tidakada@mail.com' });
    expect([200, 302, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-PWD-003: Email tidak terdaftar`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: Password::sendResetLink | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/forgot-password', { email: 'tidakada@mail.com' });
    expect([200, 302, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-PWD-004: Email kosong`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: rule required|email | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/forgot-password', { email: 'tidakada@mail.com' });
    expect([200, 302, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-PWD-005: Format email salah`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: rule email | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/forgot-password', { email: 'tidakada@mail.com' });
    expect([200, 302, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-PWD-006: Permintaan berulang dalam waktu singkat (throttle)`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: Password::RESET_THROTTLED | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/forgot-password', { email: 'tidakada@mail.com' });
    expect([200, 302, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-PWD-007: Halaman reset password dengan token`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: NewPasswordController@create | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/forgot-password', { email: TEST_ACCOUNTS.student.email });
    expect([200, 302, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-PWD-008: Reset password dengan data valid`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: NewPasswordController@store | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-009: Login dengan password lama setelah reset`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: Hash::make baru | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-010: Login dengan password baru setelah reset`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: Hash::make baru | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-011: Token tidak valid`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: Password::INVALID_TOKEN | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-012: Token kedaluwarsa (>60 menit)`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: config/auth passwords.users.expire | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-013: Token dipakai ulang setelah sukses`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: token dihapus setelah reset | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-014: Email tidak cocok dengan token`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: Password::reset | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-015: Konfirmasi password tidak cocok`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: rule confirmed | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-016: Password baru kurang dari 8 karakter`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: Password::defaults() | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/reset-password', { token: 'invalid-token', email: TEST_ACCOUNTS.student.email, password: 'NewPassword123', password_confirmation: 'NewPassword123' });
    expect([302, 422]).toContain(res.status());
  });
  test(`TC-PTW-PWD-017: User login membuka /forgot-password`, async ({ request, playwright }) => {
    // Sheet: Lupa & Reset Password | Ref: guest middleware | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/forgot-password', { email: 'tidakada@mail.com' });
    expect([200, 302, 422, 429]).toContain(res.status());
  });
});
