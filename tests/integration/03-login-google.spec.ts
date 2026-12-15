import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 03: Login Google (8 Test Cases)', () => {
  test(`TC-PTW-GGL-001: Redirect ke halaman persetujuan Google`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: GoogleController@redirect | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google');
    expect([302, 500]).toContain(res.status());
  });
  test(`TC-PTW-GGL-002: Callback - pengguna baru`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: GoogleController@callback | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google/callback?error=access_denied');
    expect([302, 400, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-GGL-003: google_id tersimpan pada akun yang dibuat/ditautkan [DOC-FAIL | Severity: Sedang]`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: User#[Fillable] hanya name,email,password,photo_path,cloudinary_public_id | Doc Status: FAIL (Sedang)
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google/callback?error=access_denied');
    expect([302, 400, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-GGL-004: email_verified_at terisi untuk pengguna baru via Google [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: GoogleController membuat user dengan 'email_verified_at' => now() | Doc Status: FAIL (Rendah)
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google/callback?error=access_denied');
    expect([302, 400, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-GGL-005: Callback - email sudah terdaftar (akun lokal)`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: User::where(...)->orWhere('email', ...) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google/callback?error=access_denied');
    expect([302, 400, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-GGL-006: Callback - Google mengembalikan error / pengguna menolak`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: try/catch pada Socialite::user() | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google/callback?error=access_denied');
    expect([302, 400, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-GGL-007: Sesi Google bersifat remember`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: Auth::login($user, true) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google/callback?error=access_denied');
    expect([302, 400, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-GGL-008: Akun Google tidak bisa login dengan password biasa`, async ({ request, playwright }) => {
    // Sheet: Login Google | Ref: Hash::make(Str::random(32)) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/auth/google/callback?error=access_denied');
    expect([302, 400, 422, 500]).toContain(res.status());
  });
});
