import dotenv from 'dotenv';
import path from 'path';

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), 'server/.env') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const ENV = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || '',
  FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID || 'diuquest',
  FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL || '',
  FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') || '',
  FIREBASE_SERVICE_ACCOUNT_PATH: process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './serviceAccountKey.json',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
  QR_HASH_SALT: process.env.QR_HASH_SALT || process.env.QR_HASH_SECRET || 'diu_quest_salt_2026_super_secure',
  DEMO_STUDENT_EMAIL: process.env.DEMO_STUDENT_EMAIL || 'fresher.cse@diu.edu.bd',
  DEMO_ADMIN_EMAIL: process.env.DEMO_ADMIN_EMAIL || 'admin@diu.edu.bd',
  INITIAL_SUPER_ADMIN_EMAIL: process.env.INITIAL_SUPER_ADMIN_EMAIL || 'superadmin@diu.edu.bd',
  ENABLE_DEMO_MODE: process.env.ENABLE_DEMO_MODE !== 'false',
  QR_VERIFY_RATE_LIMIT_WINDOW_MS: parseInt(process.env.QR_VERIFY_RATE_LIMIT_WINDOW_MS || '60000', 10),
  QR_VERIFY_MAX_ATTEMPTS_PER_WINDOW: parseInt(process.env.QR_VERIFY_MAX_ATTEMPTS_PER_WINDOW || '10', 10),
};

if (!ENV.MONGODB_URI) {
  console.warn('WARNING: MONGODB_URI is not set in environment variables.');
}
