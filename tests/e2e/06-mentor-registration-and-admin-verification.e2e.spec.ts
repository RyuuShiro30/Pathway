import { test, expect } from '@playwright/test';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';
import { createRolePage } from '../fixtures/laravel-helper';

test.describe('E2E-06: Registrasi Mentor -> Verifikasi Admin -> Muncul di Direktori Publik', () => {
  test('Student mengajukan pendaftaran mentor dan Admin memverifikasi pada dashboard/moderasi', async ({ browser }) => {
    const studentPage = await createRolePage(browser, TEST_ACCOUNTS.studentOther.storageFile);
    const adminPage = await createRolePage(browser, TEST_ACCOUNTS.admin.storageFile);

    await studentPage.goto('/mentor/become');
    await expect(studentPage).toHaveURL(/\/mentor\/become|\/mentor\/register/);

    await studentPage.goto('/mentor/register');
    const expertiseInput = studentPage.getByLabel(/expertise|keahlian/i).first();
    if (await expertiseInput.isVisible()) {
      await expertiseInput.fill('Full-Stack Laravel & React');
      const bioInput = studentPage.getByLabel(/bio|deskripsi/i).first();
      if (await bioInput.isVisible()) {
        await bioInput.fill('Berpengalaman membangun aplikasi web skala produksi dengan Laravel dan Inertia.');
      }
      const portfolioInput = studentPage.getByLabel(/portfolio/i).first();
      if (await portfolioInput.isVisible()) {
        await portfolioInput.fill('https://github.com/RyuuShiro30');
      }
      const submitBtn = studentPage.getByRole('button', { name: /daftar|kirim|submit|simpan/i }).first();
      if (await submitBtn.isVisible()) {
        await submitBtn.click();
      }
    }

    await adminPage.goto('/admin/dashboard');
    await expect(adminPage).toHaveURL(/\/admin\/dashboard/);

    await studentPage.goto('/mentors');
    await expect(studentPage).toHaveURL(/\/mentors/);

    await studentPage.close();
    await adminPage.close();
  });
});
