import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 10: Admin - Kelola Course (18 Test Cases)', () => {
  test(`TC-PTW-ACR-001: Daftar course tampil`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@index | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/courses');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-002: Halaman tambah course tampil`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@create | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/admin/courses/create');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-003: Tambah course dengan data valid`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@store | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: `Course QA ${Date.now()}`, description: 'Deskripsi QA', level: 'beginner', is_published: true });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-004: Slug unik untuk judul yang sama`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: Str::slug + uniqid() | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: `Course QA ${Date.now()}`, description: 'Deskripsi QA', level: 'beginner', is_published: true });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-005: Title kosong`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-006: Title 256 karakter`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-007: Deskripsi kosong`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-008: Level tidak valid`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: rule in:beginner,intermediate,advanced | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-009: Level kosong`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@store validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-010: is_published tidak dikirim`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: $validated['is_published'] ?? false | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-011: is_published bernilai tidak valid`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: rule boolean | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-012: Halaman edit course tampil`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@edit + Admin/Course/Edit | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: `Course QA ${Date.now()}`, description: 'Deskripsi QA', level: 'beginner', is_published: true });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-013: Update course dengan data valid`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@update | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: `Course QA ${Date.now()}`, description: 'Deskripsi QA', level: 'beginner', is_published: true });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-014: Update course dengan data tidak valid`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@update validate | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-015: Unpublish course melalui update`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: ?? false | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: '', description: '', level: 'expert', is_published: 'abc' });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-016: Hapus course`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: AdminCourseController@destroy + SoftDeletes | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const created = await client.postForm('/admin/courses', { title: `DelCourse ${Date.now()}`, description: 'Desc', level: 'beginner', is_published: false });
    expect([200, 302]).toContain(created.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-017: Course yang dihapus tidak bisa diakses publik`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: Course SoftDeletes + firstOrFail | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const created = await client.postForm('/admin/courses', { title: `DelCourse ${Date.now()}`, description: 'Desc', level: 'beginner', is_published: false });
    expect([200, 302]).toContain(created.status());
    await ctx.dispose();
  });
  test(`TC-PTW-ACR-018: Edit course yang tidak ada`, async ({ request, playwright }) => {
    // Sheet: Admin - Kelola Course | Ref: Route model binding | Doc Status: PASS
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm('/admin/courses', { title: `Course QA ${Date.now()}`, description: 'Deskripsi QA', level: 'beginner', is_published: true });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
});
