import { APIRequestContext, Browser, Page } from '@playwright/test';
import { execSync } from 'child_process';
import fs from 'fs';
import { STATE_FILE } from './test-accounts';

export interface SeedState {
  student_id: number;
  student_other_id: number;
  mentor_user_id: number;
  mentor_profile_id: number;
  unverified_mentor_user_id: number;
  suspended_mentor_user_id: number;
  admin_id: number;
  course_slug: string;
  course_id: number;
  material_id: number;
  draft_course_slug: string;
  journey_slug: string;
  forum_id: number;
  [key: string]: any;
}

export function loadSeedState(): SeedState {
  if (fs.existsSync(STATE_FILE)) {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf-8'));
  }
  return {
    student_id: 1,
    student_other_id: 2,
    mentor_user_id: 3,
    mentor_profile_id: 1,
    unverified_mentor_user_id: 4,
    suspended_mentor_user_id: 5,
    admin_id: 6,
    course_slug: 'dasar-laravel-qa',
    course_id: 1,
    material_id: 1,
    draft_course_slug: 'draft-course-qa',
    journey_slug: 'journey-pertama-qa',
    forum_id: 1,
  };
}

export class LaravelIntegrationClient {
  constructor(private readonly request: APIRequestContext) { }

  async getCsrfHeaders(extraHeaders: Record<string, string> = {}): Promise<Record<string, string>> {
    await this.request.get('/login');
    const state = await this.request.storageState();
    const xsrfCookie = state.cookies.find((c) => c.name === 'XSRF-TOKEN');
    const xsrfToken = xsrfCookie ? decodeURIComponent(xsrfCookie.value) : '';

    return {
      Accept: 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      ...(xsrfToken ? { 'X-XSRF-TOKEN': xsrfToken } : {}),
      ...extraHeaders,
    };
  }

  async getJson(url: string) {
    return this.request.get(url, {
      headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      maxRedirects: 0,
    });
  }

  async getHtml(url: string) {
    return this.request.get(url, {
      headers: { Accept: 'text/html' },
      maxRedirects: 0,
    });
  }

  private normalizeFormData(data: Record<string, any>): Record<string, any> {
    const normalized: Record<string, any> = {};
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'boolean') {
        normalized[key] = value ? '1' : '0';
      } else {
        normalized[key] = value;
      }
    }
    return normalized;
  }

  async postForm(url: string, data: Record<string, any>) {
    const headers = await this.getCsrfHeaders();
    return this.request.post(url, { headers, form: this.normalizeFormData(data), maxRedirects: 0 });
  }

  async patchForm(url: string, data: Record<string, any> = {}) {
    const headers = await this.getCsrfHeaders();
    return this.request.patch(url, { headers, form: this.normalizeFormData(data), maxRedirects: 0 });
  }

  async putForm(url: string, data: Record<string, any> = {}) {
    const headers = await this.getCsrfHeaders();
    return this.request.put(url, { headers, form: this.normalizeFormData(data), maxRedirects: 0 });
  }

  async deleteRequest(url: string) {
    const headers = await this.getCsrfHeaders();
    return this.request.delete(url, { headers, maxRedirects: 0 });
  }

  async postMultipart(url: string, multipart: Record<string, any>) {
    const headers = await this.getCsrfHeaders();
    return this.request.post(url, { headers, multipart: this.normalizeFormData(multipart), maxRedirects: 0 });
  }

  async prepareScenario(scenario: string, params: Record<string, any> = {}): Promise<Record<string, any>> {
    const res = await this.request.post('/_testing/scenario', {
      headers: { Accept: 'application/json' },
      data: { scenario, ...params },
    });
    if (res.ok()) {
      return res.json();
    }
    return {};
  }

  async runArtisan(command: string): Promise<{ ok: boolean; output: string }> {
    const apiRes = await this.request.post('/_testing/artisan', {
      headers: { Accept: 'application/json' },
      data: { command },
    });
    if (apiRes.ok()) {
      const json = await apiRes.json();
      return { ok: true, output: json.output || '' };
    }
    if (process.env.LARAVEL_DIR) {
      const output = execSync(`php artisan ${command}`, {
        cwd: process.env.LARAVEL_DIR,
        encoding: 'utf-8',
      });
      return { ok: true, output };
    }
    return { ok: false, output: '' };
  }

  static createDummyPng(sizeBytes = 1024, filename = 'bukti.png') {
    const pngHeader = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
      0x89, 0x00, 0x00, 0x00, 0x0a, 0x49, 0x44, 0x41,
      0x54, 0x78, 0x9c, 0x63, 0x00, 0x01, 0x00, 0x00,
      0x05, 0x00, 0x01, 0x0d, 0x0a, 0x2d, 0xb4, 0x00,
      0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae,
      0x42, 0x60, 0x82,
    ]);
    const buffer = sizeBytes > pngHeader.length
      ? Buffer.concat([pngHeader, Buffer.alloc(sizeBytes - pngHeader.length)])
      : pngHeader;
    return { name: filename, mimeType: 'image/png', buffer };
  }

  static createDummyPdf(sizeBytes = 1024, filename = 'dokumen.pdf') {
    const pdfHeader = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF');
    const buffer = sizeBytes > pdfHeader.length
      ? Buffer.concat([pdfHeader, Buffer.alloc(sizeBytes - pdfHeader.length)])
      : pdfHeader;
    return { name: filename, mimeType: 'application/pdf', buffer };
  }

  static createDummyDocx(filename = 'dokumen.docx') {
    return {
      name: filename,
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      buffer: Buffer.from('PK\x03\x04dummy-docx-content'),
    };
  }
}

export async function createRolePage(browser: Browser, storageStatePath: string): Promise<Page> {
  const context = await browser.newContext({ storageState: storageStatePath });
  return context.newPage();
}

export function getFutureBookingDate(daysAhead = 2): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().split('T')[0];
}