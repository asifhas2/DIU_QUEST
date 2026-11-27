import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import { User } from '../models/User.js';
import { WorldLevel } from '../models/WorldLevel.js';
import { UserProgress } from '../models/UserProgress.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { XpTransaction } from '../models/XpTransaction.js';
import {
  getWorldLevels,
  getWorldLevelById,
  completeWorldNode,
} from '../controllers/worldController.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/diu_quest_test';

// Simple mock for Express Response
function createMockResponse() {
  const res: any = {
    statusCode: 200,
    headers: {},
    data: null,
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(body: any) {
      res.data = body;
      return res;
    },
    send(body: any) {
      res.data = body;
      return res;
    },
  };
  return res;
}

// Simple mock for AuthenticatedRequest
function createMockRequest(userDoc: any, params: any = {}, body: any = {}, query: any = {}) {
  return {
    user: {
      dbUser: userDoc,
    },
    params,
    body,
    query,
  } as any;
}

async function runStep3Tests() {
  console.log('\n======================================================');
  console.log('🚀 Running DIU QUEST v3.0 — Step 3 3D Diorama & Levels Test');
  console.log('======================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, msg: string) {
    if (condition) {
      console.log(`  ✅ PASS: ${msg}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${msg}`);
      failed++;
    }
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // 1. Create a fresh test user
    const testUserId = new mongoose.Types.ObjectId();
    const testUser = await User.create({
      _id: testUserId,
      authUid: `fb_step3_${Date.now()}`,
      username: `step3_explorer_${Date.now()}`,
      email: `step3_test_${Date.now()}@daffodilvarsity.edu.bd`,
      role: 'student',
      selectedDepartmentId: 'dept_swe',
      entryMode: 'mode_a_fresher',
      virtualIdStage: 'applicant_pass',
    });

    await PlayerStats.create({
      userId: testUserId.toString(),
      totalXp: 0,
      currentLevel: 1,
      rankTitle: 'Campus Novice',
      streakDays: 1,
      lastActiveDate: new Date(),
      questsCompleted: 0,
      badgesEarned: 0,
    });

    // -------------------------------------------------------------
    // Test 1: GET /api/world/levels returns all 8 islands
    // -------------------------------------------------------------
    console.log('\n--- Test 1: GET /api/world/levels returns 8 3D Islands ---');
    const req1 = createMockRequest(testUser);
    const res1 = createMockResponse();
    await getWorldLevels(req1, res1);

    assert(res1.statusCode === 200, 'getWorldLevels returned HTTP 200');
    assert(res1.data && Array.isArray(res1.data.levels), 'Returned array of levels');
    assert(res1.data.levels.length >= 8, `Returned at least 8 levels (count: ${res1.data.levels.length})`);

    const levels = res1.data.levels;

    // -------------------------------------------------------------
    // Test 2: Verify 3D positions and Level 0 to 7 ordering
    // -------------------------------------------------------------
    console.log('\n--- Test 2: Verify 3D Coordinates & Archipelago Layout ---');
    for (let i = 0; i < 8; i++) {
      const lvl = levels.find((l: any) => l.order === i);
      assert(!!lvl, `Level ${i} island exists`);
      if (lvl) {
        assert(
          Array.isArray(lvl.position3D) && lvl.position3D.length === 3,
          `Level ${i} (${lvl.slug}) has valid 3D position: [${lvl.position3D?.join(', ')}]`
        );
        assert(
          typeof lvl.titleEn === 'string' && lvl.titleEn.length > 0,
          `Level ${i} has English title: "${lvl.titleEn}"`
        );
        assert(
          typeof lvl.titleBn === 'string' && lvl.titleBn.length > 0,
          `Level ${i} has Bangla title: "${lvl.titleBn}"`
        );
        assert(
          lvl.timerSeconds === null,
          `Level ${i} strictly enforces zero countdown timers (timerSeconds: null)`
        );
      }
    }

    // -------------------------------------------------------------
    // Test 3: Verify Initial Status (Level 0 available, others locked)
    // -------------------------------------------------------------
    console.log('\n--- Test 3: Initial Island Progression States ---');
    const lvl0 = levels.find((l: any) => l.order === 0);
    const lvl1 = levels.find((l: any) => l.order === 1);
    const lvl7 = levels.find((l: any) => l.order === 7);

    assert(lvl0.status === 'available', 'Level 0 Start Gate is available on first arrival');
    assert(lvl1.status === 'locked', 'Level 1 is locked before Level 0 completion');
    assert(lvl7.status === 'locked', 'Level 7 Legend Island is locked');

    // -------------------------------------------------------------
    // Test 4: Level 4 Campus Life Hub & Sub-Zones Configuration
    // -------------------------------------------------------------
    console.log('\n--- Test 4: Level 4 Campus Life Hub & Branching Architecture ---');
    const lvl4 = levels.find((l: any) => l.order === 4);
    assert(!!lvl4, 'Level 4 Campus Life Hub exists');
    assert(
      lvl4.nodeType === 'branching_hub',
      `Level 4 nodeType is branching_hub (actual: ${lvl4.nodeType})`
    );
    assert(
      (lvl4.applicableModes?.includes('applicant') || lvl4.applicableModes?.includes('mode_a_fresher')) &&
      (lvl4.applicableModes?.includes('running_student') || lvl4.applicableModes?.includes('mode_b_running')),
      'Level 4 applies to both fresher and running student modes'
    );

    // -------------------------------------------------------------
    // Test 5: GET /api/world/levels/:id inspector
    // -------------------------------------------------------------
    console.log('\n--- Test 5: Inspect Level 0 details and cards ---');
    const req5 = createMockRequest(testUser, { id: lvl0.id });
    const res5 = createMockResponse();
    await getWorldLevelById(req5, res5);

    assert(res5.statusCode === 200, 'getWorldLevelById returned HTTP 200');
    assert(res5.data && res5.data.level, 'Level details returned');
    assert(
      Array.isArray(res5.data.level.overviewCards) && res5.data.level.overviewCards.length > 0,
      `Level 0 has ${res5.data.level.overviewCards?.length} overview briefing cards`
    );
    assert(
      Array.isArray(res5.data.level.questions) && res5.data.level.questions.length > 0,
      `Level 0 has ${res5.data.level.questions?.length} challenge questions`
    );

    // -------------------------------------------------------------
    // Test 6: Solve Level 0 Node challenge
    // -------------------------------------------------------------
    console.log('\n--- Test 6: Node challenge completion ---');

    // Complete Level 0 with correct answers
    const questions = res5.data.level.questions;
    const answers: Record<string, string> = {};
    questions.forEach((q: any) => {
      answers[q.id] = q.correctOptionId;
    });

    const req6Solve = createMockRequest(testUser, { id: lvl0.id }, { answers });
    const res6Solve = createMockResponse();
    await completeWorldNode(req6Solve, res6Solve);

    assert(res6Solve.statusCode === 200, 'completeWorldNode returned HTTP 200');
    assert(res6Solve.data.success === true, 'Completion success flag is true');
    assert(res6Solve.data.earnedXp === lvl0.rewardXp, `Earned correct XP (+${res6Solve.data.earnedXp})`);
    assert(
      Array.isArray(res6Solve.data.newlyUnlockedIds) && res6Solve.data.newlyUnlockedIds.length > 0,
      'Successfully unlocked next island (Level 1)'
    );

    // -------------------------------------------------------------
    // Test 7: Verify Updated Level States & Idempotency
    // -------------------------------------------------------------
    console.log('\n--- Test 7: Verify Dynamic Progression in World Levels ---');
    const req7 = createMockRequest(testUser);
    const res7 = createMockResponse();
    await getWorldLevels(req7, res7);

    const updatedLevels = res7.data.levels;
    const updatedLvl0 = updatedLevels.find((l: any) => l.order === 0);
    const updatedLvl1 = updatedLevels.find((l: any) => l.order === 1);

    assert(updatedLvl0.status === 'completed', 'Level 0 status updated to "completed"');
    assert(updatedLvl1.status === 'available', 'Level 1 status updated to "available" for 3D traversal');

    // Idempotency check: completing Level 0 again awards 0 XP
    const req7Retry = createMockRequest(testUser, { id: lvl0.id }, { answers });
    const res7Retry = createMockResponse();
    await completeWorldNode(req7Retry, res7Retry);
    assert(res7Retry.statusCode === 200, 'Re-attempt returned HTTP 200');
    assert(res7Retry.data.earnedXp === 0, 'Re-attempt awards strictly 0 XP (idempotency preserved)');

    // Clean up test data
    await User.findByIdAndDelete(testUserId);
    await PlayerStats.deleteOne({ userId: testUserId.toString() });
    await UserProgress.deleteMany({ userId: testUserId.toString() });
    await XpTransaction.deleteMany({ userId: testUserId.toString() });

    console.log('\n======================================================');
    console.log(`Step 3 Test Results: ${passed} PASSED, ${failed} FAILED`);
    console.log('======================================================\n');

    await mongoose.disconnect();
    process.exit(failed > 0 ? 1 : 0);
  } catch (err: any) {
    console.error('Fatal test error:', err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

runStep3Tests();
