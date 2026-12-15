import { test as setup, expect } from '@playwright/test';
import fs from 'fs';
import { STATE_FILE, TEST_ACCOUNTS } from './test-accounts';

setup('0. Seed Baseline Database State via /_testing/seed', async ({ request }) => {
  const res = await request.post('/_testing/seed', {
    headers: { Accept: 'application/json' },
    data: {
      student_email: TEST_ACCOUNTS.student.email,
      student_other_email: TEST_ACCOUNTS.studentOther.email,
      mentor_email: TEST_ACCOUNTS.mentor.email,
      admin_email: TEST_ACCOUNTS.admin.email,
      password: TEST_ACCOUNTS.student.password,
    },
  });

  if (res.ok()) {
    const seedData = await res.json();
    fs.writeFileSync(STATE_FILE, JSON.stringify(seedData, null, 2));
  } else {
    fs.writeFileSync(
      STATE_FILE,
      JSON.stringify({
        student_id: Number(process.env.STUDENT_ID || 1),
        student_other_id: Number(process.env.STUDENT_OTHER_ID || 2),
        mentor_user_id: Number(process.env.MENTOR_USER_ID || 3),
        mentor_profile_id: Number(process.env.MENTOR_PROFILE_ID || 1),
        unverified_mentor_user_id: Number(process.env.UNVERIFIED_MENTOR_ID || 4),
        suspended_mentor_user_id: Number(process.env.SUSPENDED_MENTOR_ID || 5),
        admin_id: Number(process.env.ADMIN_ID || 6),
        course_slug: process.env.TEST_COURSE_SLUG || 'dasar-laravel-qa',
        course_id: Number(process.env.TEST_COURSE_ID || 1),
        material_id: Number(process.env.TEST_MATERIAL_ID || 1),
        draft_course_slug: process.env.DRAFT_COURSE_SLUG || 'draft-course-qa',
        journey_slug: process.env.TEST_JOURNEY_SLUG || 'journey-pertama-qa',
        forum_id: Number(process.env.TEST_FORUM_ID || 1),
      }, null, 2)
    );
  }
});

setup('1. Autentikasi Student State', async ({ page }) => {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(TEST_ACCOUNTS.student.email);
  await page.locator('input[name="password"]').fill(TEST_ACCOUNTS.student.password);
  await page.getByRole('button', { name: /log in|masuk/i }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  await page.context().storageState({ path: TEST_ACCOUNTS.student.storageFile });
});

setup('2. Autentikasi Student Lain (IDOR Testing) State', async ({ page }) => {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(TEST_ACCOUNTS.studentOther.email);
  await page.locator('input[name="password"]').fill(TEST_ACCOUNTS.studentOther.password);
  await page.getByRole('button', { name: /log in|masuk/i }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  await page.context().storageState({ path: TEST_ACCOUNTS.studentOther.storageFile });
});

setup('3. Autentikasi Mentor State', async ({ page }) => {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(TEST_ACCOUNTS.mentor.email);
  await page.locator('input[name="password"]').fill(TEST_ACCOUNTS.mentor.password);
  await page.getByRole('button', { name: /log in|masuk/i }).click();
  await expect(page).toHaveURL(/\/dashboard|\/mentor\/dashboard/);
  await page.context().storageState({ path: TEST_ACCOUNTS.mentor.storageFile });
});

setup('4. Autentikasi Admin State', async ({ page }) => {
  await page.goto('/admin/login');
  await page.locator('input[type="email"], input[name="email"], input#email').first().fill(TEST_ACCOUNTS.admin.email);
  await page.locator('input[type="password"], input[name="password"], input#password').first().fill(TEST_ACCOUNTS.admin.password);
  await page.locator('button[type="submit"]').first().click();
  await expect(page).toHaveURL(/\/admin\/dashboard/);
  await page.context().storageState({ path: TEST_ACCOUNTS.admin.storageFile });
});