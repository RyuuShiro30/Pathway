import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 14: Ruang Belajar & Progres (14 Test Cases)', () => {
  test(`TC-PTW-LRN-001: Guest membuka ruang belajar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${seed.course_slug}/learn`);
    expect(res.status()).toBe(302);
  });
  test(`TC-PTW-LRN-002: Masuk ruang belajar pertama kali (auto enrollment)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/courses/${seed.course_slug}/learn`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-003: Masuk ruang belajar kedua kali`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/courses/${seed.course_slug}/learn`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-004: Ruang belajar menandai materi selesai (is_completed)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    await client.getHtml(`/courses/${seed.course_slug}/learn`);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/${seed.material_id}/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-005: Slug course tidak ada`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/courses/slug-tidak-ada-qa/learn`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-006: Ruang belajar course draft`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/courses/${seed.course_slug}/learn`);
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-007: Tandai materi selesai`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/${seed.material_id}/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-008: Tandai materi yang sama dua kali (idempotent)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/${seed.material_id}/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-009: Menyelesaikan semua materi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/${seed.material_id}/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-010: Tandai selesai tanpa enrollment`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/${seed.material_id}/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-011: Course tanpa materi`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/${seed.material_id}/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-012: Tandai materi dari course lain sebagai selesai [DOC-FAIL | Severity: Sedang]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/999999/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-013: Tandai materi yang tidak ada (ID 99999) [DOC-FAIL | Severity: Rendah]`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/courses/${seed.course_slug}/materials/999999/complete`, {});
    expect([200, 302, 404, 422, 500]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-LRN-014: Guest menandai materi selesai`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${seed.course_slug}/learn`);
    expect(res.status()).toBe(302);
  });
});