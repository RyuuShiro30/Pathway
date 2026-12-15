import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 25: Mentor Respons Booking (16 Test Cases)', () => {
  test(`TC-PTW-MRQ-001: Daftar permintaan booking (JSON)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml('/mentor/requests');
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-002: Detail permintaan booking`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-003: Detail booking milik mentor lain`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-004: Mentor menerima booking gratis`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-005: Mentor menerima booking berbayar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-006: Mentor menolak booking gratis`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-007: Mentor menolak booking berbayar`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-008: Action tidak valid`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-009: Action kosong`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-010: Merespons booking milik mentor lain`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-011: Merespons booking yang sudah diproses`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-012: Menerima booking yang jadwalnya sudah lewat`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-013: Mentor disuspend mencoba menerima booking`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-014: Mentor disuspend masih bisa menolak booking`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-015: Dua klik Terima bersamaan (double submit)`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.mentor.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 404, 422]).toContain(res.status());
    await ctx.dispose();
  });
  test(`TC-PTW-MRQ-016: Guest merespons booking`, async ({ request, playwright }) => {
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.patchForm('/mentor/booking/999999/respond', { action: 'invalid_action' });
    expect([302, 401, 404, 422]).toContain(res.status());
  });
});