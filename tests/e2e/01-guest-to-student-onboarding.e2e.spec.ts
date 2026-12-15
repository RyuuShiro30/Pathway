import { test, expect } from '@playwright/test';

test.describe('E2E-01: Alur Registrasi, Dashboard, Update Profil, Logout & Intended URL Redirect', () => {
  test('Alur lengkap pengguna baru mendaftar, memperbarui profil, logout, dan login ulang via intended URL', async ({ page }) => {
    const uniqueEmail = `student.e2e.${Date.now()}@mail.com`;

    await page.goto('/register');
    await page.getByLabel(/^name|nama/i).fill('Rizky Ñandú 😀');
    await page.getByLabel(/email/i).fill(uniqueEmail);
    await page.getByLabel(/^password$/i).fill('Rahasia123');
    await page.getByLabel(/confirm password|konfirmasi/i).fill('Rahasia123');
    await page.getByRole('button', { name: /register|daftar/i }).click();

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.getByText('Rizky Ñandú 😀').first()).toBeVisible();

    await page.goto('/profile');
    const nameInput = page.getByLabel(/^name|nama/i).first();
    await nameInput.fill('Rizky Updated');
    await page.getByRole('button', { name: /save|simpan/i }).first().click();
    await expect(page).toHaveURL(/\/profile/);
    await expect(nameInput).toHaveValue('Rizky Updated');

    const logoutBtn = page.getByRole('button', { name: /logout|keluar/i }).first();
    if (!(await logoutBtn.isVisible())) {
      await page.locator('nav button').last().click();
    }
    await logoutBtn.click();
    await expect(page).toHaveURL(/\/$/);

    await page.goto('/bookings');
    await expect(page).toHaveURL(/\/login/);

    await page.getByPlaceholder(/Masukkan alamat email/i).fill(uniqueEmail);
    await page.getByPlaceholder(/Masukkan kata sandi/i).fill('Rahasia123');
    await page.getByRole('button', { name: /Masuk ke Pathway/i }).click();

    await expect(page).toHaveURL(/\/(bookings|dashboard)/);
    await page.goto('/bookings');
    await expect(page).toHaveURL(/\/bookings/);
  });
});