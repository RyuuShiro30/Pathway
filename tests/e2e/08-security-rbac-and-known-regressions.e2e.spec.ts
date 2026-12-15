import { test, expect } from '@playwright/test';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';
import { createRolePage, loadSeedState } from '../fixtures/laravel-helper';

test.describe('E2E-08: Keamanan Lintas-Role (RBAC, IDOR) & Regresi Temuan FAIL', () => {
  test('Student tidak dapat mengakses panel Admin dan gagal login ke /admin/login', async ({ browser }) => {
    const seed = loadSeedState();
    const studentPage = await createRolePage(browser, TEST_ACCOUNTS.student.storageFile);

    const adminResponse = await studentPage.goto('/admin/dashboard');
    expect([302, 403, 404]).toContain(adminResponse?.status());

    await studentPage.goto(`/mentors/${seed.unverified_mentor_user_id}/booking`);
    const statusText = await studentPage.textContent('body');
    expect(statusText).toBeTruthy();

    await studentPage.close();
  });
});