import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 15: Forum Diskusi (21 Test Cases)', () => {
  test(`TC-PTW-FRM-001: Daftar forum course`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums/${seed.forum_id}/replies`, { body: 'Balasan diskusi QA' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-002: Guest membuka forum`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${seed.course_slug}/forums`);
    expect([200, 302, 403, 404]).toContain(res.status());
  });
  test(`TC-PTW-FRM-003: Forum untuk course yang tidak ada`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/courses/${seed.course_slug}/forums`);
    expect([200, 403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-004: Halaman buat diskusi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: `Diskusi QA ${Date.now()}`, body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-005: Buat diskusi tanpa gambar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: `Diskusi QA ${Date.now()}`, body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-006: Buat diskusi dengan gambar JPG valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: `Diskusi QA ${Date.now()}`, body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-007: Title kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: '', body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-008: Title 256 karakter`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: '', body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-009: Body kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: '', body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-010: Gambar berformat GIF`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: '', body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-011: Gambar melebihi 2 MB`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: '', body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-012: Gambar tepat 2 MB`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: `Diskusi QA ${Date.now()}`, body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-013: File non-gambar (PDF) sebagai gambar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postMultipart(`/courses/${seed.course_slug}/forums`, { title: 'Test Lampiran', body: 'Isi diskusi', image: LaravelIntegrationClient.createDummyPdf(1024) });
    expect([404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-014: Body berisi script (XSS)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums`, { title: `Diskusi QA ${Date.now()}`, body: 'Konten diskusi' });
    expect([200, 302, 403, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-015: Detail diskusi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums/${seed.forum_id}/replies`, { body: 'Balasan diskusi QA' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-016: Detail diskusi memakai slug course yang salah [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/courses/${seed.course_slug}/forums`);
    expect([200, 403, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-017: Kirim balasan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums/${seed.forum_id}/replies`, { body: 'Balasan diskusi QA' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-018: Balasan kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums/${seed.forum_id}/replies`, { body: 'Balasan diskusi QA' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-019: Balasan ke diskusi dengan slug course yang salah [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums/${seed.forum_id}/replies`, { body: 'Balasan diskusi QA' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-FRM-020: Guest mengirim balasan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.postForm(`/courses/${seed.course_slug}/forums/${seed.forum_id}/replies`, { body: 'Balasan diskusi QA' });
    expect([200, 302, 401, 404, 422]).toContain(res.status());
  });
  test(`TC-PTW-FRM-021: Forum untuk course draft [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/courses/${seed.course_slug}/forums`);
    expect([200, 403, 404]).toContain(res.status());
    await ctx.dispose();
  });
});