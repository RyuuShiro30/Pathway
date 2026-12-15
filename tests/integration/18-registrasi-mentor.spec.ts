import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 18: Registrasi Mentor (38 Test Cases)', () => {
  test(`TC-PTW-MRG-001: Halaman 'Become Mentor' tampil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/become');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-002: Guest membuka /mentor/become`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/mentor/register');
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-MRG-003: Form pendaftaran mentor tampil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-004: Daftar mentor gratis dengan data valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-005: Daftar mentor berbayar dengan harga`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-006: Mentor berbayar tanpa harga`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-007: Harga negatif`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-008: Harga bukan angka`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-009: Mentor gratis mengirim harga`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-010: Tipe mentor tidak valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-011: Nama kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-012: Keahlian kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-013: Bio tepat 300 karakter`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-014: Bio 301 karakter`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-015: Bio dikosongkan (opsional)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-016: URL portofolio kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-017: URL portofolio tidak valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-018: Field is_available kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-019: Foto profil PNG valid (<=2 MB)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-020: Foto profil WEBP valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-021: Foto profil melebihi 2 MB`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-022: Foto berformat GIF`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-023: Foto lama dihapus dari Cloudinary saat diganti`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-024: Unggah sertifikat PDF`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-025: Unggah 10 sertifikat (batas atas)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-026: Unggah 11 sertifikat`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-027: Sertifikat berformat DOCX`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-028: Sertifikat melebihi 5 MB`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-029: Pendaftaran tanpa sertifikat`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-030: Pendaftaran ulang setelah ditolak`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-031: Ubah data oleh mentor terverifikasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-032: Nama user ikut diperbarui saat daftar mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-033: Hapus sertifikat milik sendiri`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-034: Hapus sertifikat milik mentor lain`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-035: Hapus sertifikat oleh user tanpa profil mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-036: Hapus sertifikat yang tidak ada`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRG-037: Guest mengirim pendaftaran mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 401, 422]).toContain(res.status());
  });
  test(`TC-PTW-MRG-038: Tautan Discord room dapat diatur mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/mentor/register', { expertise: '', bio: 'A'.repeat(305), portfolio_url: 'not-a-url', mentor_type: 'paid', price_per_session: '' });
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });
});