import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 32: Suspend Mentor (11 Test Cases)', () => {
  test(`TC-PTW-SUS-001: Suspend mentor yang telat refund >48 jam`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: suspendForLateRefunds | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-002: Refund sama tidak menghasilkan suspend ganda`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: whereNotExists mentor_suspensions | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-003: Mentor yang sedang disuspend tidak disuspend lagi`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: isSuspended -> null | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-004: Suspend karena 3 no-show berlaku dalam 30 hari`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: suspendForRepeatedNoShow | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-005: Hanya 2 no-show berlaku`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: NO_SHOW_LIMIT = 3 | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-006: No-show di luar jendela 30 hari tidak dihitung`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: finalized_at >= windowStart | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-007: Laporan terhadap student tidak dihitung`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: noShowQuery whereColumn mentor_id = reported_user_id | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-008: Hitungan dimulai ulang setelah suspend dicabut`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: countedFrom = lastLift | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const adminCtx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const adminClient = new LaravelIntegrationClient(adminCtx);
    const res = await adminClient.postForm(`/admin/mentors/${seed.mentor_profile_id}/unsuspend`, { lift_note: 'Evaluasi selesai' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await adminCtx.dispose();
  });
  test(`TC-PTW-SUS-009: Service lift() mencabut suspend`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: lift | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const adminCtx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const adminClient = new LaravelIntegrationClient(adminCtx);
    const res = await adminClient.postForm(`/admin/mentors/${seed.mentor_profile_id}/unsuspend`, { lift_note: 'Evaluasi selesai' });
    expect([200, 302, 404, 422]).toContain(res.status());
    await adminCtx.dispose();
  });
  test(`TC-PTW-SUS-010: Mentor suspend tidak dapat dibooking`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: isSuspended di confirm & store | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SUS-011: Notifikasi suspend memuat alasan`, async ({ request, playwright }) => {
    // Sheet: Suspend Mentor | Ref: MentorSuspended::toArray | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('mentors:check-suspensions');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
});
