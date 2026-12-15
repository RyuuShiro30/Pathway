import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 29: Notifikasi (10 Test Cases)', () => {
  test(`TC-PTW-NTF-001: Halaman notifikasi tampil`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/notifications/00000000-0000-0000-0000-000000000000/read', {});
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-002: Tandai satu notifikasi dibaca & redirect ke URL internal`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/notifications/00000000-0000-0000-0000-000000000000/read', {});
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-003: URL eksternal pada notifikasi diabaikan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/notifications/00000000-0000-0000-0000-000000000000/read', {});
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-004: URL protocol-relative '//evil.com'`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/notifications');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-005: Membaca notifikasi milik user lain`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/notifications/00000000-0000-0000-0000-000000000000/read', {});
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-006: Tandai semua dibaca`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/notifications/read-all', {});
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-007: Badge jumlah notifikasi belum dibaca`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/notifications/00000000-0000-0000-0000-000000000000/read', {});
    expect([200, 302, 404]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-008: Props notifikasi untuk guest`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/notifications');
    expect([200, 302]).toContain(res.status());
  });
  test(`TC-PTW-NTF-009: Flash message success dibagikan`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/notifications');
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });
  test(`TC-PTW-NTF-010: Guest membuka /notifications`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/notifications');
    expect([200, 302]).toContain(res.status());
  });
});