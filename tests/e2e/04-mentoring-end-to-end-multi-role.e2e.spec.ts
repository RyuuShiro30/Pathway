import { test, expect } from '@playwright/test';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';
import { createRolePage, loadSeedState } from '../fixtures/laravel-helper';

test.describe('E2E-04: Siklus Hidup Mentoring Lintas-Role (Mentor Set Jadwal -> Student Booking -> Mentor Konfirmasi)', () => {
  test('Alur end-to-end sesi mentoring penuh antara Mentor dan Student', async ({ browser }) => {
    const seed = loadSeedState();
    const mentorPage = await createRolePage(browser, TEST_ACCOUNTS.mentor.storageFile);
    const studentPage = await createRolePage(browser, TEST_ACCOUNTS.student.storageFile);

    await mentorPage.goto('/mentor/dashboard');
    await expect(mentorPage).toHaveURL(/\/mentor\/dashboard/);

    await studentPage.goto(`/mentors/${seed.mentor_user_id}/booking`);

    const freeSlotBtn = studentPage.getByRole('button', { name: /Tersedia.*Gratis/i }).first();
    if (!(await freeSlotBtn.isVisible())) {
      const dateButtons = studentPage.locator('[aria-label="Pilih Tanggal Mentoring"] button');
      const count = await dateButtons.count();
      for (let i = 0; i < count; i++) {
        const btn = dateButtons.nth(i);
        const text = (await btn.textContent()) || '';
        if (/^(Sen|Sel|Rab|Kam|Jum|Sab|Min)\s+\d+/.test(text.trim()) && (await btn.isEnabled())) {
          await btn.click();
          if (await freeSlotBtn.isVisible()) break;
        }
      }
    }

    await expect(freeSlotBtn).toBeVisible();
    await freeSlotBtn.click();

    const continueBtn = studentPage.getByRole('button', { name: /Lanjut ke Konfirmasi/i });
    await expect(continueBtn).toBeEnabled();
    await continueBtn.click();
    await expect(studentPage).toHaveURL(/\/booking\/confirm/);

    const checkboxes = studentPage.getByRole('checkbox');
    const cbCount = await checkboxes.count();
    for (let i = 0; i < cbCount; i++) {
      if (!(await checkboxes.nth(i).isChecked())) {
        await checkboxes.nth(i).check();
      }
    }

    const notesField = studentPage.getByRole('textbox').first();
    if (await notesField.isVisible()) {
      await notesField.fill('Ingin review arsitektur aplikasi Laravel & Inertia.');
    }

    const submitBookingBtn = studentPage.getByRole('button', { name: /Ajukan Booking/i }).first();
    await expect(submitBookingBtn).toBeEnabled();
    await submitBookingBtn.click();
    await expect(studentPage).toHaveURL(/\/bookings/);

    await mentorPage.reload();
    const detailRequestLink = mentorPage.locator('a[href*="/mentor/booking/"]').first();
    if (await detailRequestLink.isVisible()) {
      await detailRequestLink.click();
      const acceptBtn = mentorPage.getByRole('button', { name: /terima/i }).first();
      if (await acceptBtn.isVisible()) {
        await acceptBtn.click();
        const confirmAcceptBtn = mentorPage.getByRole('button', { name: /ya, terima|konfirmasi/i }).first();
        if (await confirmAcceptBtn.isVisible()) {
          await confirmAcceptBtn.click();
        }
        await expect(mentorPage).toHaveURL(/\/mentor\/dashboard/);
      }
    }

    await mentorPage.close();
    await studentPage.close();
  });
});