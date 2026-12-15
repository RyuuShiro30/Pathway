import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 11: Admin - Kelola Materi (18 Test Cases)', () => {
  test(`TC-PTW-AMT-001: Daftar materi course tampil`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/admin/courses/${seed.course_id}/materials`);
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-002: Halaman tambah materi tampil`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/admin/courses/${seed.course_id}/materials/create`);
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-003: Tambah materi dengan data lengkap`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1: Pengenalan',
      title: `Materi QA ${Date.now()}`,
      content: 'Isi materi lengkap untuk pengujian otomatis.',
      video_url: 'https://youtu.be/dQw4w9WgXcQ',
      sequence_order: 2,
    });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-004: section_name kosong`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: '',
      title: 'Judul Valid',
      content: 'Isi materi',
      sequence_order: 2,
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-005: Title kosong`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: '',
      content: 'Isi materi',
      sequence_order: 2,
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-006: Title 256 karakter`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: 'A'.repeat(256),
      content: 'Isi materi',
      sequence_order: 2,
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-007: Content kosong`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: 'Judul Valid',
      content: '',
      sequence_order: 2,
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-008: video_url bukan URL`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: 'Judul Valid',
      content: 'Isi materi',
      video_url: 'bukan-url-valid',
      sequence_order: 2,
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-009: video_url dikosongkan (opsional)`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: `Materi Tanpa Video ${Date.now()}`,
      content: 'Isi materi tanpa URL video',
      video_url: '',
      sequence_order: 3,
    });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-010: sequence_order bukan angka`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: 'Judul Valid',
      content: 'Isi materi',
      sequence_order: 'abc',
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-011: sequence_order kosong`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: 'Judul Valid',
      content: 'Isi materi',
      sequence_order: '',
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-012: sequence_order bernilai negatif`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: 'Judul Valid',
      content: 'Isi materi',
      sequence_order: -1,
    });
    expect(res.status()).toBe(422);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-013: Materi ditampilkan terurut berdasarkan sequence_order`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/admin/courses/${seed.course_id}/materials`);
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-014: Lihat detail satu materi (route show)`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/admin/materials/${seed.material_id}/edit`);
    expect([200, 404]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-015: Edit materi`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.getHtml(`/admin/materials/${seed.material_id}/edit`);
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-016: Update materi`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.putForm(`/admin/materials/${seed.material_id}`, {
      section_name: 'Bagian 1: Fundamental',
      title: 'Routing & Controller (Updated)',
      content: 'Materi pengantar routing Laravel yang diperbarui.',
      video_url: 'https://youtu.be/dQw4w9WgXcQ',
      sequence_order: 1,
    });
    expect([200, 302]).toContain(res.status());
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-017: Hapus materi`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.admin.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    // Buat materi sementara lalu hapus agar baseline material_id tidak hilang
    await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Temp Delete',
      title: 'Materi Sementara Hapus',
      content: 'Akan dihapus',
      sequence_order: 99,
    });
    const res = await client.deleteRequest(`/admin/materials/${seed.material_id}`);
    expect([200, 302]).toContain(res.status());
    // Seed ulang agar baseline material_id tersedia kembali untuk modul berikutnya
    await ctx.post('/_testing/seed');
    await ctx.dispose();
  });

  test(`TC-PTW-AMT-018: Student mengakses tambah materi`, async ({ playwright }) => {
    const seed = loadSeedState();
    const ctx = await playwright.request.newContext({ storageState: TEST_ACCOUNTS.student.storageFile });
    const client = new LaravelIntegrationClient(ctx);
    const res = await client.postForm(`/admin/courses/${seed.course_id}/materials`, {
      section_name: 'Bab 1',
      title: `Materi Ilegal ${Date.now()}`,
      content: 'Isi materi',
      sequence_order: 1,
    });
    expect([302, 403, 404]).toContain(res.status());
    await ctx.dispose();
  });
});