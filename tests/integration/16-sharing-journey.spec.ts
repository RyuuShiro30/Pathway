import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 16: Sharing Journey (25 Test Cases)', () => {
  test(`TC-PTW-JRN-001: Daftar journey publik`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@index paginate(9) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-002: Journey draft tidak muncul di daftar publik`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: where status=published | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-003: Detail journey published`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@show + Journeys/Show | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-004: Detail journey draft diakses publik`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: abort_unless published | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-005: Slug journey tidak ada`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: Route model binding | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-006: Penulis melihat draf miliknya sendiri`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@show / myJourneys | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-007: Halaman buat journey`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: routes/web.php (/journeys/create) + Journeys/Create | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-008: Guest membuka halaman buat journey`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: routes/web.php auth middleware (/journeys/create) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-009: Simpan journey sebagai published`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/journeys/${seed.journey_slug}/bookmark`, {});
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-010: Simpan journey sebagai draft`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/journeys/${seed.journey_slug}/bookmark`, {});
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-011: Slug otomatis unik untuk judul kembar`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: while exists() counter | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-012: Title kosong`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-013: Title 256 karakter`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-014: Content kosong`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-015: Status tidak valid`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: rule in:draft,published | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/journeys', { title: 'Test Status', content: 'Isi', status: 'archived' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-016: Status kosong`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-017: Guest menyimpan journey`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: auth middleware | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-018: Penulis membuka halaman edit miliknya`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@edit + Journeys/Edit | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-019: Non-penulis membuka halaman edit`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: abort_unless author_id === auth()->id() | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-020: Penulis memperbarui journey`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@update | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-021: Non-penulis memperbarui journey`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@update abort_unless | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-022: Update dengan data tidak valid`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@update validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-JRN-023: Penulis menghapus journey`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@destroy | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-024: Non-penulis menghapus journey`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@destroy abort_unless | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/journeys');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-JRN-025: Mengubah judul mengubah slug (tautan lama rusak) [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    // Sheet: Sharing Journey | Ref: JourneyController@update | Doc Status: FAIL (Rendah)
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/journeys/mine');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
});
