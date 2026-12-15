import { test, expect } from '@playwright/test';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('E2E-03: Alur Belajar Student (Katalog -> Enroll -> Progres -> Forum Diskusi -> Sharing Journey)', () => {
  test.use({ storageState: TEST_ACCOUNTS.student.storageFile });

  test('Student membuka katalog course, belajar & menandai materi selesai, berdiskusi, dan menulis Journey', async ({ page }) => {
    await page.goto('/courses');
    const firstCourseLink = page.locator('a[href*="/courses/"]').first();
    await expect(firstCourseLink).toBeVisible();
    await firstCourseLink.click();

    const startLearnBtn = page.getByRole('link', { name: /mulai belajar|lanjut belajar|learn/i }).first();
    if (await startLearnBtn.isVisible()) {
      await startLearnBtn.click();
      await expect(page).toHaveURL(/\/courses\/.+\/learn/);

      const completeBtn = page.getByRole('button', { name: /selesai|complete/i }).first();
      if (await completeBtn.isVisible()) {
        await completeBtn.click();
      }
    }

    const currentUrl = page.url();
    const courseSlugMatch = currentUrl.match(/\/courses\/([^\/]+)/);
    if (courseSlugMatch) {
      const slug = courseSlugMatch[1];
      const forumTitle = `Pertanyaan Routing ${Date.now()}`;

      await page.goto(`/courses/${slug}/forums/create`);
      const forumInputs = page.getByRole('textbox');
      await forumInputs.nth(0).fill(forumTitle);
      await forumInputs.nth(1).fill('Bagaimana best practice menggunakan middleware di Laravel?');
      await page.getByRole('button', { name: /kirim|submit|buat/i }).first().click();

      await expect(page).toHaveURL(new RegExp(`/courses/${slug}/forums`));
      await expect(page.getByText(forumTitle).first()).toBeVisible();

      await page.getByText(forumTitle).first().click();
      await page.getByRole('textbox').last().fill('Gunakan group middleware pada routes/web.php.');
      await page.getByRole('button', { name: /balas|kirim|reply/i }).first().click();
      await expect(page.getByText('Gunakan group middleware pada routes/web.php.').first()).toBeVisible();
    }

    const journeyTitle = `Perjalanan Belajar ${Date.now()}`;
    await page.goto('/journeys/create');
    await page.getByPlaceholder(/Masukkan judul ceritamu/i).fill(journeyTitle);
    await page.getByPlaceholder(/Ceritakan pengalaman belajar/i).fill('Pengalaman mengikuti bootcamp dan mentoring di Pathway.');
    await page.getByRole('combobox').first().selectOption({ index: 1 });
    await page.getByRole('button', { name: /Simpan Cerita/i }).click();

    await expect(page).toHaveURL(/\/journeys/);
  });
});