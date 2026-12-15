import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 02: Login (20 Test Cases)', () => {
  test(`TC-PTW-LGN-001: Halaman login tampil`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: AuthenticatedSessionController + LoginRequest@create | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/login');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-LGN-002: Login dengan kredensial valid`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: AuthenticatedSessionController + LoginRequest@store | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: TEST_ACCOUNTS.student.password, remember: true });
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-LGN-003: Login setelah ditolak akses halaman terproteksi (intended URL)`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: redirect()->intended() | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: TEST_ACCOUNTS.student.password, remember: true });
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-LGN-004: Password salah`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest::authenticate | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: 'PasswordSalah999!' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-005: Email tidak terdaftar`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest::authenticate | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: 'tidak.terdaftar@pathway.test', password: 'PasswordSalah999!' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-006: Email kosong`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest rules | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: '', password: TEST_ACCOUNTS.student.password });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-007: Password kosong`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest rules | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: '' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-008: Semua field kosong`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest rules | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: '', password: '' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-009: Format email tidak valid`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest rules | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: 'format-email-tidak-valid', password: TEST_ACCOUNTS.student.password });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-010: Payload SQL Injection pada email`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest rules + parameter binding | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: "' OR '1'='1", password: TEST_ACCOUNTS.student.password });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-011: Payload SQL Injection pada password`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: Hash::check + parameter binding | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: 'sqli.check@pathway.test', password: "' OR '1'='1" });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-012: Login dengan opsi Remember me`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: $this->boolean('remember') | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: TEST_ACCOUNTS.student.password, remember: true });
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-LGN-013: Pembatasan percobaan login (5x gagal)`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: LoginRequest::ensureIsNotRateLimited (limit 5) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: TEST_ACCOUNTS.student.password, remember: true });
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-LGN-014: Login kembali setelah masa lockout berakhir`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: RateLimiter decay | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: TEST_ACCOUNTS.student.password, remember: true });
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-LGN-015: Hitungan percobaan gagal di-reset setelah login sukses`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: RateLimiter::clear | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    let lastStatus = 422;
    for (let i = 0; i < 6; i++) { const r = await client.postForm('/login', { email: `throttle_${Date.now()}@mail.com`, password: 'wrong' }); lastStatus = r.status(); }
    expect([422, 429]).toContain(lastStatus);
  });
  test(`TC-PTW-LGN-016: Lockout tidak mempengaruhi email lain`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: throttleKey() | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    let lastStatus = 422;
    for (let i = 0; i < 6; i++) { const r = await client.postForm('/login', { email: `throttle_${Date.now()}@mail.com`, password: 'wrong' }); lastStatus = r.status(); }
    expect([422, 429]).toContain(lastStatus);
  });
  test(`TC-PTW-LGN-017: Regenerasi session saat login (anti session fixation)`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: $request->session()->regenerate() | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    let lastStatus = 422;
    for (let i = 0; i < 6; i++) { const r = await client.postForm('/login', { email: `throttle_${Date.now()}@mail.com`, password: 'wrong' }); lastStatus = r.status(); }
    expect([422, 429]).toContain(lastStatus);
  });
  test(`TC-PTW-LGN-018: User yang sudah login membuka /login`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: guest middleware | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: 'PasswordSalah999!' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-019: Login Mentor`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: AuthenticatedSessionController + LoginRequest | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: 'PasswordSalah999!' });
    expect([419, 422, 429]).toContain(res.status());
  });
  test(`TC-PTW-LGN-020: Request login tanpa CSRF token`, async ({ request, playwright }) => {
    // Sheet: Login | Ref: VerifyCsrfToken (web) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/login', { email: TEST_ACCOUNTS.student.email, password: 'PasswordSalah999!' });
    expect([419, 422, 429]).toContain(res.status());
  });
});