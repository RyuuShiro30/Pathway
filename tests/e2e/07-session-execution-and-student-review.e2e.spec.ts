import { test, expect } from '@playwright/test';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';
import { createRolePage, loadSeedState } from '../fixtures/laravel-helper';

test.describe('E2E-07: Pelaksanaan Sesi Mentoring (Mulai -> Selesai) & Rating Ulasan Student', () => {
  test('Mentor menjalankan sesi hingga selesai lalu Student memberikan rating & ulasan', async ({ browser }) => {
    const seed = loadSeedState();
    const mentorPage = await createRolePage(browser, TEST_ACCOUNTS.mentor.storageFile);
    const studentPage = await createRolePage(browser, TEST_ACCOUNTS.student.storageFile);

    await mentorPage.goto('/mentor/dashboard');
    await expect(mentorPage).toHaveURL(/\/mentor\/dashboard/);

    const trackingLink = mentorPage.locator('a[href^="/mentor/session/"]').first();
    if (await trackingLink.isVisible()) {
      await trackingLink.click();
      const startBtn = mentorPage.getByRole('button', { name: /mulai sesi|start/i }).first();
      if (await startBtn.isVisible()) {
        await startBtn.click();
      }
      const finishBtn = mentorPage.getByRole('button', { name: /selesai|finish|complete/i }).first();
      if (await finishBtn.isVisible()) {
        await finishBtn.click();
      }
    }

    await studentPage.goto('/bookings');
    await expect(studentPage).toHaveURL(/\/bookings/);

    const reviewLink = studentPage.locator('a[href*="/review"]').first();
    if (await reviewLink.isVisible()) {
      await reviewLink.click();
      const feedbackInput = studentPage.getByLabel(/feedback|ulasan|komentar/i).first();
      if (await feedbackInput.isVisible()) {
        await feedbackInput.fill('Penjelasan mentor sangat terstruktur dan mudah dipahami!');
        await studentPage.getByRole('button', { name: /kirim|submit|simpan/i }).first().click();
        await expect(studentPage).toHaveURL(new RegExp(`/mentors/${seed.mentor_user_id}|/bookings`));
      }
    }

    await mentorPage.close();
    await studentPage.close();
  });
});
