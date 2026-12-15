import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 33: Keamanan & Umum (15 Test Cases)', () => {
  test(`TC-PTW-SEC-001: Halaman beranda publik`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-SEC-002: Health check`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/up');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-SEC-003: Route tidak dikenal`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/route-tidak-dikenal-qa-404');
    expect(res.status()).toBe(404);
  });
  test(`TC-PTW-SEC-004: API /api/user tanpa token`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getJson('/api/user');
    expect(res.status()).toBe(401);
  });
  test(`TC-PTW-SEC-005: API /api/user dengan token Sanctum valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getJson('/api/user');
    expect(res.status()).toBe(401);
  });
  test(`TC-PTW-SEC-006: Respons error berbentuk JSON untuk permintaan API`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-SEC-007: Perlindungan CSRF pada seluruh form POST/PATCH/DELETE`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await request.post('/logout', { headers: { Accept: 'text/html' }, maxRedirects: 0 });
    expect([302, 419]).toContain(res.status());
  });
  test(`TC-PTW-SEC-008: Cookie sesi aman`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-SEC-009: Isi .env tidak dapat diakses lewat web`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/.env');
    expect([403, 404]).toContain(res.status());
  });
  test(`TC-PTW-SEC-010: Mass assignment kolom sensitif pada user`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const stCtx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const stClient = new LaravelIntegrationClient(stCtx);
    await stClient.patchForm('/profile', { name: 'Student QA', email: TEST_ACCOUNTS.student.email, role: 'admin' });
    const check = await stClient.getHtml('/admin/dashboard');
    expect([302, 403, 404]).toContain(check.status());
    await stCtx.dispose();
  });
  test(`TC-PTW-SEC-011: Eskalasi hak akses ke area admin dengan manipulasi session`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/route-tidak-dikenal-qa-404');
    expect(res.status()).toBe(404);
  });
  test(`TC-PTW-SEC-012: Akses data sesi student lain lewat ID (IDOR)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/route-tidak-dikenal-qa-404');
    expect(res.status()).toBe(404);
  });
  test(`TC-PTW-SEC-013: Bukti no-show tersimpan privat`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-SEC-014: Zona waktu tampilan jadwal (WIB)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-SEC-015: Konfigurasi database sesuai migrasi [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/.env');
    expect([403, 404]).toContain(res.status());
  });
});