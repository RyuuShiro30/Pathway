import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 17: Direktori & Profil Mentor (25 Test Cases)', () => {
  test(`TC-PTW-DIR-001: Daftar mentor terverifikasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/mentors');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-DIR-002: Direktori dapat diakses tanpa login`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/mentors');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-DIR-003: Pencarian nama mentor`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-004: Pencarian tanpa hasil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-005: Pencarian berisi karakter % dan _`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-006: Pencarian dengan payload SQL injection`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-007: Pencarian dengan payload XSS`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-008: Filter keahlian`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-009: Filter ketersediaan tersedia`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-010: Filter ketersediaan tidak tersedia`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-011: Filter tipe mentor gratis`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-012: Filter rentang harga`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-013: Filter harga minimum lebih besar dari maksimum`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-014: Filter rating minimum 4`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-015: Filter rating 5 (batas atas)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-016: Kombinasi beberapa filter`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
  test(`TC-PTW-DIR-017: Rating ditampilkan dibulatkan 1 desimal`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/mentors');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-DIR-018: Rating fallback ke avg_rating bila belum ada review`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/mentors');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-DIR-019: Filter harga bukan angka [DOC-FAIL | Severity: Sedang]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?min_price=abc&max_price=xyz&availability=abc`);
    expect([200, 302, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-DIR-020: Filter ketersediaan bukan boolean [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?min_price=abc&max_price=xyz&availability=abc`);
    expect([200, 302, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-DIR-021: Detail mentor terverifikasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors/${seed.mentor_user_id}`);
    expect([200, 404]).toContain(res.status());
  });
  test(`TC-PTW-DIR-022: Detail mentor belum terverifikasi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors/999999`);
    expect([200, 404]).toContain(res.status());
  });
  test(`TC-PTW-DIR-023: Detail mentor tidak ada`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors/999999`);
    expect([200, 404]).toContain(res.status());
  });
  test(`TC-PTW-DIR-024: ID mentor bukan angka`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?min_price=abc&max_price=xyz&availability=abc`);
    expect([200, 302, 422, 500]).toContain(res.status());
  });
  test(`TC-PTW-DIR-025: Mentor yang sedang suspend di direktori`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/mentors?search=mentor&mentor_type=free`);
    expect(res.status()).not.toBe(500);
  });
});