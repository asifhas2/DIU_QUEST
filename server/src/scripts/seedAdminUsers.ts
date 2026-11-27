import dotenv from 'dotenv';
import path from 'path';

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), 'server/.env') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

import { connectDB, disconnectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { ENV } from '../config/env.js';

async function seedAdminUsers() {
  console.log('[SeedAdmin] Connecting to MongoDB Atlas...');
  await connectDB();

  const demoAccounts = [
    {
      authUid: 'usr_demo_student',
      email: ENV.DEMO_STUDENT_EMAIL,
      username: 'tanvir_fresher',
      avatarId: 'TA',
      department: 'Computer Science & Engineering',
      batch: '62nd Batch',
      primaryCampusId: 'campus_diu_smart_city',
      role: 'student',
      isDiuVerified: true,
      isDemoUser: true,
    },
    {
      authUid: 'usr_demo_admin',
      email: ENV.DEMO_ADMIN_EMAIL,
      username: 'campus_admin_diu',
      avatarId: 'CA',
      department: 'Campus Operations',
      batch: 'Staff',
      primaryCampusId: 'campus_diu_smart_city',
      role: 'campus_admin',
      isDiuVerified: true,
      isDemoUser: true,
    },
    {
      authUid: 'usr_demo_superadmin',
      email: ENV.INITIAL_SUPER_ADMIN_EMAIL,
      username: 'super_admin_diu',
      avatarId: 'SA',
      department: 'DIU Quest Governance',
      batch: 'System',
      primaryCampusId: 'campus_diu_smart_city',
      role: 'super_admin',
      isDiuVerified: true,
      isDemoUser: true,
    },
  ];

  for (const acc of demoAccounts) {
    const existing = await User.findOneAndUpdate(
      { email: acc.email.toLowerCase() },
      { $set: acc },
      { upsert: true, new: true }
    );
    console.log(`[SeedAdmin] Synced user: ${existing.email} -> Role: [${existing.role}]`);

    // Ensure initial PlayerStats exists
    await PlayerStats.findOneAndUpdate(
      { userId: existing.authUid },
      {
        $setOnInsert: {
          campusId: 'campus_diu_smart_city',
          totalXp: existing.role === 'student' ? 280 : 5000,
          level: existing.role === 'student' ? 2 : 10,
          currentStreak: 3,
          rankTitle: existing.role === 'super_admin' ? 'Grandmaster Admin' : 'Pathfinder',
          completedMissionCount: existing.role === 'student' ? 1 : 15,
        },
      },
      { upsert: true }
    );
  }

  console.log('[SeedAdmin] All demo accounts and RBAC permissions successfully seeded!');
  await disconnectDB();
}

seedAdminUsers().catch((err) => {
  console.error('[SeedAdmin Error]', err);
  process.exit(1);
});
