
import { test, expect, request as playwrightRequest } from '@playwright/test';
import { LaravelIntegrationClient } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 34: Redeem Point', () => {

  test('TC-PTW-RDM-001: Mentor dapat membuka halaman katalog Badge', async () => {
    const ctx = await playwrightRequest.newContext({
      storageState: TEST_ACCOUNTS.mentor.storageFile,
    });

    try {
      const client = new LaravelIntegrationClient(ctx);
      const res = await client.getHtml('/mentor/badges');

      expect(res.status()).toBe(200);
    } finally {
      await ctx.dispose();
    }
  });

  test('TC-PTW-RDM-002: Mentor dapat membuka halaman katalog Merchandise', async () => {
    const ctx = await playwrightRequest.newContext({
      storageState: TEST_ACCOUNTS.mentor.storageFile,
    });

    try {
      const client = new LaravelIntegrationClient(ctx);
      const res = await client.getHtml('/mentor/merchandise');

      expect(res.status()).toBe(200);
    } finally {
      await ctx.dispose();
    }
  });

  test('TC-PTW-RDM-003: Mentor dapat membuka halaman riwayat penukaran Merchandise', async () => {
    const ctx = await playwrightRequest.newContext({
      storageState: TEST_ACCOUNTS.mentor.storageFile,
    });

    try {
      const client = new LaravelIntegrationClient(ctx);
      const res = await client.getHtml('/mentor/merchandise/history');

      expect(res.status()).toBe(200);
    } finally {
      await ctx.dispose();
    }
  });

  test('TC-PTW-RDM-004: Penukaran Merchandise ditolak jika data penerima tidak lengkap', async () => {
    const ctx = await playwrightRequest.newContext({
      storageState: TEST_ACCOUNTS.mentor.storageFile,
    });

    try {
      const client = new LaravelIntegrationClient(ctx);

      const res = await client.postForm('/mentor/merchandise/1/redeem', {
        quantity: 1,
      });

      expect(res.status()).toBe(422);
    } finally {
      await ctx.dispose();
    }
  });

  test('TC-PTW-RDM-005: Penukaran Merchandise ditolak jika jumlah barang kurang dari satu', async () => {
    const ctx = await playwrightRequest.newContext({
      storageState: TEST_ACCOUNTS.mentor.storageFile,
    });

    try {
      const client = new LaravelIntegrationClient(ctx);

      const res = await client.postForm('/mentor/merchandise/1/redeem', {
        quantity: 0,
        recipient_name: 'Mentor QA',
        phone_number: '081234567890',
        shipping_address: 'Alamat Pengujian Pathway',
      });

      expect(res.status()).toBe(422);
    } finally {
      await ctx.dispose();
    }
  });

  test('TC-PTW-RDM-006: Penukaran Badge dengan ID yang tidak ditemukan ditolak', async () => {
    const ctx = await playwrightRequest.newContext({
      storageState: TEST_ACCOUNTS.mentor.storageFile,
    });

    try {
      const client = new LaravelIntegrationClient(ctx);

      const res = await client.postForm('/mentor/badges/99999999/redeem', {});

      expect(res.status()).toBe(302);
      expect(res.headers()['location']).toBeTruthy();
    } finally {
      await ctx.dispose();
    }
  });

});
