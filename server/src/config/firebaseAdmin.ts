import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ENV } from './env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let firebaseAdminApp: admin.app.App | null = null;

export function initFirebaseAdmin(): admin.app.App {
  if (firebaseAdminApp) {
    return firebaseAdminApp;
  }

  try {
    // 1. Try reading serviceAccountKey.json if it exists
    const serviceAccountFilePath = path.resolve(__dirname, '../../serviceAccountKey.json');
    if (fs.existsSync(serviceAccountFilePath)) {
      const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountFilePath, 'utf8'));
      firebaseAdminApp = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: serviceAccount.project_id || ENV.FIREBASE_PROJECT_ID,
      });
      console.log('[Firebase Admin] Initialized with serviceAccountKey.json');
      return firebaseAdminApp;
    }

    // 2. Fall back to individual credentials in .env
    if (ENV.FIREBASE_CLIENT_EMAIL && ENV.FIREBASE_PRIVATE_KEY) {
      firebaseAdminApp = admin.initializeApp({
        credential: admin.credential.cert({
          projectId: ENV.FIREBASE_PROJECT_ID,
          clientEmail: ENV.FIREBASE_CLIENT_EMAIL,
          privateKey: ENV.FIREBASE_PRIVATE_KEY,
        }),
      });
      console.log('[Firebase Admin] Initialized with ENV credentials');
      return firebaseAdminApp;
    }

    // 3. Fall back to default application credentials
    firebaseAdminApp = admin.initializeApp({
      projectId: ENV.FIREBASE_PROJECT_ID,
    });
    console.log('[Firebase Admin] Initialized with application default credentials');
    return firebaseAdminApp;
  } catch (err) {
    console.error('[Firebase Admin] Failed to initialize:', err);
    throw err;
  }
}

export function getFirebaseAuth(): admin.auth.Auth {
  if (!firebaseAdminApp) {
    initFirebaseAdmin();
  }
  return admin.auth();
}
