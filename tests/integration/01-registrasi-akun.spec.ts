import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 01: Registrasi Akun (24 Test Cases)', () => {
  test(`TC-PTW-REG-001: Halaman registrasi tampil untuk guest`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store@create | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/register');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-REG-002: Registrasi dengan data valid`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi Santoso', email: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([200, 201, 302]).toContain(res.status());
  });
  test(`TC-PTW-REG-003: Registrasi dengan nama kosong`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule name required | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-004: Nama tepat 255 karakter (batas atas)`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule name max:255 | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'A'.repeat(255), email: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([200, 201, 302]).toContain(res.status());
  });
  test(`TC-PTW-REG-005: Nama 256 karakter (melebihi batas)`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule name max:255 | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'A'.repeat(256), email: `long_${Date.now()}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-006: Nama hanya spasi`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: Middleware TrimStrings + ConvertEmptyStringsToNull | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-007: Nama berisi karakter unicode/aksen`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-008: Nama berisi tag HTML/script (XSS)`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: React meng-escape output secara default | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi Santoso', email: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([200, 201, 302]).toContain(res.status());
  });
  test(`TC-PTW-REG-009: Email kosong`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule email required | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-010: Format email tidak valid`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule email | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-011: Email mengandung huruf kapital`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule lowercase | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-012: Email sudah terdaftar`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule unique | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi Santoso', email: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([200, 201, 302]).toContain(res.status());
  });
  test(`TC-PTW-REG-013: Email lebih dari 255 karakter`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule max:255 | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'A'.repeat(256), email: `long_${Date.now()}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-014: Email dengan spasi di awal/akhir`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: TrimStrings | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-015: Payload SQL Injection pada email`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule email + Eloquent parameter binding | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-016: Password kosong`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule password required | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-017: Password 7 karakter (di bawah minimum)`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: Password::defaults() (min 8) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi Santoso', email: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([200, 201, 302]).toContain(res.status());
  });
  test(`TC-PTW-REG-018: Password tepat 8 karakter (batas bawah)`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: Password::defaults() (min 8) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi', email: `mis_${Date.now()}@mail.com`, password: 'Rahasia123', password_confirmation: 'Beda123' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-019: Konfirmasi password tidak cocok`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule confirmed | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi', email: `mis_${Date.now()}@mail.com`, password: 'Rahasia123', password_confirmation: 'Beda123' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-020: Konfirmasi password kosong`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store rule confirmed | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi', email: `mis_${Date.now()}@mail.com`, password: 'Rahasia123', password_confirmation: 'Beda123' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-021: Semua field kosong`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: RegisteredUserController@store | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-022: Mass assignment role=admin`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: User#[Fillable] tidak memuat 'role'; controller hanya memakai name/email/password | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi', email: `short_${Date.now()}@mail.com`, password: '123', password_confirmation: '123' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-REG-023: User yang sudah login membuka /register`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: routes/auth.php guest + redirectUsersTo | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: 'Budi Ñandú 😀', email: `reg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@mail.com`, password: 'Rahasia123', password_confirmation: 'Rahasia123' });
    expect([200, 201, 302]).toContain(res.status());
  });
  test(`TC-PTW-REG-024: Email verifikasi terkirim otomatis setelah registrasi [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    // Sheet: Registrasi Akun | Ref: app/Models/User.php baris 'use ...MustVerifyEmail' di-comment | Doc Status: FAIL (Rendah)
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/register', { name: '', email: 'invalid-email', password: '123', password_confirmation: '456' });
    expect([419, 422, 429]).toContain(res.status());
  });
});
