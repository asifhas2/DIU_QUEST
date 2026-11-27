import { connectDB, disconnectDB } from '../config/db.js';
import mongoose from 'mongoose';
import { initFirebaseAdmin } from '../config/firebaseAdmin.js';

async function testConnection() {
  console.log('=== DIU QUEST Milestone 3 Database & Auth Verification ===');
  try {
    const conn = await connectDB();
    console.log('✓ Successfully connected to MongoDB Atlas cluster!');
    console.log(`✓ Active Database Name: ${conn.connection.name}`);

    // Verify collections can be listed
    const collections = await conn.connection.db?.listCollections().toArray();
    console.log(`✓ Existing Collections count: ${collections?.length || 0}`);

    // Test Firebase Admin initialization
    const adminApp = initFirebaseAdmin();
    console.log(`✓ Firebase Admin initialized for project: ${adminApp.options.projectId}`);

    await disconnectDB();
    console.log('✓ Verification completed with zero errors.');
  } catch (err: any) {
    console.error('✗ Verification failed:', err.message);
    process.exit(1);
  }
}

testConnection();
