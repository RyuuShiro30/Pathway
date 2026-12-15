import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const authDir = path.join(__dirname, '../.auth');
if (!fs.existsSync(authDir)) {
  fs.mkdirSync(authDir, { recursive: true });
}

export const STATE_FILE = path.join(authDir, 'seed-state.json');

export const TEST_ACCOUNTS = {
  student: {
    email: process.env.STUDENT_EMAIL || 'student.qa@pathway.test',
    password: process.env.STUDENT_PASSWORD || 'Rahasia123',
    storageFile: path.join(authDir, 'student.json'),
  },
  studentOther: {
    email: process.env.STUDENT_OTHER_EMAIL || 'student2.qa@pathway.test',
    password: process.env.STUDENT_OTHER_PASSWORD || 'Rahasia123',
    storageFile: path.join(authDir, 'student-other.json'),
  },
  mentor: {
    email: process.env.MENTOR_EMAIL || 'mentor.qa@pathway.test',
    password: process.env.MENTOR_PASSWORD || 'Rahasia123',
    storageFile: path.join(authDir, 'mentor.json'),
  },
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin.qa@pathway.test',
    password: process.env.ADMIN_PASSWORD || 'Rahasia123',
    storageFile: path.join(authDir, 'admin.json'),
  },
};