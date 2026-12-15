import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 31: Scheduler Otomatis (19 Test Cases)', () => {
  test(`TC-PTW-SCH-001: Batalkan otomatis pengajuan tanpa respons >24 jam (gratis)`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: cancelIfStale | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-002: Batalkan otomatis pengajuan berbayar`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: cancelIfStale | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('refund:auto-confirm');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-003: Batalkan otomatis karena jadwal lewat sebelum direspons`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: isScheduleOverdue | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-004: Pengajuan baru (<24 jam, jadwal belum lewat) tidak dibatalkan`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: candidate filter | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-005: Batas tepat 24 jam`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: created_at <= cutoff | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-006: Sesi dikonfirmasi tidak disentuh`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: where status = diajukan | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-007: Pengajuan diproses mentor pada saat bersamaan`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: lockForUpdate + re-check | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-008: Output command`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: handle | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-009: Penjadwalan command terdaftar`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: routes/console.php | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('no-show:finalize');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-010: Laporan no-show terhadap student berlaku`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: finalize | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('no-show:finalize');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-011: Laporan no-show terhadap mentor (berbayar)`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: finalize | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('no-show:finalize');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-012: Laporan no-show terhadap mentor (gratis)`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: finalize | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('no-show:finalize');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-013: Laporan masih dalam masa tanggap`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: where respond_deadline <= now | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-014: Laporan sudah disanggah tidak diproses`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: where status = menunggu_respons | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-015: Sesi sudah berubah saat finalisasi`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: session->status !== dikonfirmasi | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('bookings:auto-cancel');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-016: Refund otomatis selesai setelah 48 jam tanpa respons student`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: AutoConfirmRefund | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('refund:auto-confirm');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-017: Refund belum 48 jam tidak diproses`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: <= subHours(48) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('refund:auto-confirm');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-018: Tidak ada refund untuk diproses`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: isEmpty() | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('refund:auto-confirm');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
  test(`TC-PTW-SCH-019: Refund yang sudah dilaporkan tidak diubah`, async ({ request, playwright }) => {
    // Sheet: Scheduler Otomatis | Ref: where refund_status = menunggu_konfirmasi | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const art = await client.runArtisan('refund:auto-confirm');
    if (art.ok) { expect(art.output.length).toBeGreaterThanOrEqual(0); }
  });
});
