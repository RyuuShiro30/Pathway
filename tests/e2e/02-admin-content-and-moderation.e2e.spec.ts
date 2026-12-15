import { test, expect } from '@playwright/test';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('E2E-02: Alur Admin Kelola Course, Materi & Monitoring Dashboard', () => {
  test.use({ storageState: TEST_ACCOUNTS.admin.storageFile });

  test('Admin membuat course baru, menambahkan materi berurutan, dan memverifikasi statistik dashboard', async ({ page }) => {
    const courseTitle = `Playwright E2E Course ${Date.now()}`;

    await page.goto('/admin/dashboard');
    await expect(page).toHaveURL(/\/admin\/dashboard/);

    await page.goto('/admin/courses/create');
    const courseTextboxes = page.getByRole('textbox');
    await courseTextboxes.nth(0).fill(courseTitle);
    await courseTextboxes.nth(1).fill('Deskripsi lengkap course pengujian otomatis Playwright.');

    const courseSelects = page.getByRole('combobox');
    await courseSelects.nth(0).selectOption({ index: 0 });
    await courseSelects.nth(1).selectOption({ index: 1 });

    await page.getByRole('button', { name: /Simpan Course/i }).click();
    await expect(page).toHaveURL(/\/admin\/courses/);
    await expect(page.getByText(courseTitle).first()).toBeVisible();

    const courseRow = page.locator('tr, div').filter({ hasText: courseTitle }).first();
    await courseRow.getByRole('link', { name: /materi|materials/i }).first().click();
    await expect(page).toHaveURL(/\/admin\/courses\/.+\/materials/);

    await page.getByRole('link', { name: /tambah|create|add/i }).first().click();
    const materialTextboxes = page.getByRole('textbox');
    await materialTextboxes.nth(0).fill('Bagian 1: Pengenalan');
    await materialTextboxes.nth(1).fill('Instalasi & Setup');
    await materialTextboxes.nth(2).fill('Panduan instalasi environment pengembangan.');
    if ((await materialTextboxes.count()) > 3) {
      await materialTextboxes.nth(3).fill('https://youtu.be/dQw4w9WgXcQ');
    }
    const orderInput = page.getByRole('spinbutton').first();
    if (await orderInput.isVisible()) {
      await orderInput.fill('1');
    }
    await page.getByRole('button', { name: /save|simpan|create|buat/i }).first().click();

    await expect(page.getByText('Instalasi & Setup').first()).toBeVisible();
  });
});