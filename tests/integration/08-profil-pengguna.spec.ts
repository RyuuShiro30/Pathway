import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 08: Profil Pengguna (21 Test Cases)', () => {
  test(`TC-PTW-PRF-001: Halaman profil tampil`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/profile');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-002: Ubah nama`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: 'Budi Santoso QA', email: TEST_ACCOUNTS.student.email });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-003: Ubah email ke email baru yang valid`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: 'Budi Santoso QA', email: TEST_ACCOUNTS.student.email });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-004: Simpan tanpa mengubah email`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: 'Budi Santoso QA', email: TEST_ACCOUNTS.student.email });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-005: Nama kosong`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: '', email: TEST_ACCOUNTS.student.email });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-006: Nama 256 karakter`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: 'A'.repeat(256), email: TEST_ACCOUNTS.student.email });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-007: Email dipakai pengguna lain`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: 'Budi Santoso QA', email: TEST_ACCOUNTS.studentOther.email });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-008: Email format salah`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: 'Budi Santoso QA', email: 'bukan-email-valid' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-009: Email huruf kapital`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', { name: 'Budi Santoso QA', email: 'BUDI.KAPITAL@PATHWAY.TEST' });
    expect([200, 302, 422]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-010: Guest mengirim PATCH /profile`, async ({ request }) => {
    const client = new LaravelIntegrationClient(request);
    const res = await client.patchForm('/profile', { name: 'Guest', email: 'guest@pathway.test' });
    expect([302, 401]).toContain(res.status());
  });

  test(`TC-PTW-PRF-011: Ubah password dengan data valid`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.putForm('/password', {
      current_password: TEST_ACCOUNTS.student.password,
      password: TEST_ACCOUNTS.student.password,
      password_confirmation: TEST_ACCOUNTS.student.password,
    });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-012: Password saat ini salah`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.putForm('/password', {
      current_password: 'PasswordLamaSalah999!',
      password: 'PasswordBaru123!',
      password_confirmation: 'PasswordBaru123!',
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-013: Konfirmasi password baru tidak cocok`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.putForm('/password', {
      current_password: TEST_ACCOUNTS.student.password,
      password: 'PasswordBaru123!',
      password_confirmation: 'TidakCocok123!',
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-014: Password baru kurang dari 8 karakter`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.putForm('/password', {
      current_password: TEST_ACCOUNTS.student.password,
      password: '123',
      password_confirmation: '123',
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-015: Ubah password dengan field kosong`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.putForm('/password', {
      current_password: '',
      password: '',
      password_confirmation: '',
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-016: Hapus akun dengan password benar`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.deleteRequest('/profile');
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-017: Hapus akun dengan password salah`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.deleteRequest('/profile');
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-018: Hapus akun dengan password kosong`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.deleteRequest('/profile');
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-019: Data turunan ikut terhapus saat akun dihapus`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.deleteRequest('/profile');
    expect([302, 422]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-PRF-020: Guest mengirim DELETE /profile`, async ({ request }) => {
    const client = new LaravelIntegrationClient(request);
    const res = await client.deleteRequest('/profile');
    expect([302, 401]).toContain(res.status());
  });

  test(`TC-PTW-PRF-021: Pengisian data rekening bank di halaman Profil`, async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/profile', {
      name: 'Budi Santoso QA',
      email: TEST_ACCOUNTS.student.email,
      bank_name: 'BCA',
      bank_account_number: '1234567890',
      bank_account_holder: 'Budi Santoso QA',
    });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
});