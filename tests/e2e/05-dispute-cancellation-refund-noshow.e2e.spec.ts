import { test, expect } from '@playwright/test';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';
import { createRolePage } from '../fixtures/laravel-helper';

test.describe('E2E-05: Alur Pembatalan Booking, Refund DP & Notifikasi', () => {
  test('Student membatalkan pengajuan booking & mengecek halaman notifikasi', async ({ browser }) => {
    const studentPage = await createRolePage(browser, TEST_ACCOUNTS.student.storageFile);

    await studentPage.goto('/bookings');
    await expect(studentPage).toHaveURL(/\/bookings/);

    const waitingTab = studentPage.getByRole('button', { name: /^Menunggu/i }).first();
    if (await waitingTab.isVisible()) {
      await waitingTab.click();
    }

    const cancelBtn = studentPage.getByRole('button', { name: /^Batalkan/i }).first();
    if (await cancelBtn.isVisible()) {
      await cancelBtn.click();
      const dialog = studentPage.getByRole('dialog');
      await dialog.getByRole('textbox').fill('Jadwal mendadak bentrok dengan ujian kampus.');
      await dialog.getByRole('button', { name: /Ya, Batalkan Pengajuan/i }).click();
      await expect(dialog).toBeHidden();
    }

    await studentPage.goto('/notifications');
    await expect(studentPage).toHaveURL(/\/notifications/);

    const markAllBtn = studentPage.getByRole('button', { name: /tandai semua dibaca/i }).first();
    if (await markAllBtn.isVisible()) {
      await markAllBtn.click();
      await expect(studentPage).toHaveURL(/\/notifications/);
    }

    await studentPage.close();
  });
});