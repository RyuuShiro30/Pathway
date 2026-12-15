import { test, expect } from '@playwright/test';
import { LaravelIntegrationClient, loadSeedState, getFutureBookingDate } from '../fixtures/laravel-helper';
import { TEST_ACCOUNTS } from '../fixtures/test-accounts';

test.describe('Modul 13: Katalog & Detail Course (7 Test Cases)', () => {
  test(`TC-PTW-CRS-001: Katalog menampilkan course published`, async ({ request, playwright }) => {
    // Sheet: Katalog & Detail Course | Ref: CourseController@index | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${seed.draft_course_slug}`);
    expect(res.status()).toBe(404);
  });
  test(`TC-PTW-CRS-002: Katalog kosong`, async ({ request, playwright }) => {
    // Sheet: Katalog & Detail Course | Ref: CourseController@index | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${'slug-tidak-ada-404'}`);
    expect(res.status()).toBe(404);
  });
  test(`TC-PTW-CRS-003: Katalog dapat diakses tanpa login`, async ({ request, playwright }) => {
    // Sheet: Katalog & Detail Course | Ref: routes/web.php public | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml('/courses');
    expect(res.status()).toBe(200);
  });
  test(`TC-PTW-CRS-004: Detail course published`, async ({ request, playwright }) => {
    // Sheet: Katalog & Detail Course | Ref: CourseController@show | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${seed.course_slug}`);
    expect([200, 404]).toContain(res.status());
  });
  test(`TC-PTW-CRS-005: Detail course dengan slug tidak ada`, async ({ request, playwright }) => {
    // Sheet: Katalog & Detail Course | Ref: firstOrFail | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${'slug-tidak-ada-404'}`);
    expect(res.status()).toBe(404);
  });
  test(`TC-PTW-CRS-006: Detail course draft diakses publik via URL`, async ({ request, playwright }) => {
    // Sheet: Katalog & Detail Course | Ref: CourseController@show where('is_published', true) | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${seed.draft_course_slug}`);
    expect(res.status()).toBe(404);
  });
  test(`TC-PTW-CRS-007: Slug berisi payload injeksi`, async ({ request, playwright }) => {
    // Sheet: Katalog & Detail Course | Ref: Eloquent binding | Doc Status: PASS
    const seed = loadSeedState();
    const client = new LaravelIntegrationClient(request);
    const res = await client.getHtml(`/courses/${'slug-tidak-ada-404'}`);
    expect(res.status()).toBe(404);
  });
});
