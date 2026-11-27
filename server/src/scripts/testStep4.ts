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

async function runStep4Tests() {
  console.log('\n======================================================');
  console.log('🚀 Running DIU QUEST v3.0 — Step 4 Overview-First & Timer-Free Engine Test');
  console.log('======================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, message: string) {
    if (condition) {
      console.log(`  ✓ ${message}`);
      passed++;
    } else {
      console.error(`  ✗ FAIL: ${message}`);
      failed++;
    }
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('[TestStep4] Connected to MongoDB Atlas successfully.');

    // Create unique test user
    const testEmail = `step4_tester_${Date.now()}@diu.edu.bd`;
    const userDoc = await User.create({
      username: `Step4Hero_${Date.now()}`,
      authUid: `auth_step4_${Date.now()}`,
      email: testEmail,
      isDiuVerified: true,
      selectedRole: 'fresher',
      selectedDepartmentId: 'dept_swe',
      virtualIdStage: 'applicant_pass',
      createdAt: new Date(),
    });

    await PlayerStats.create({
      userId: userDoc._id.toString(),
      totalXp: 0,
      weeklyXp: 0,
      level: 1,
      rankTitle: 'Pathfinder',
      completedNodeCount: 0,
      current3DNodeId: 'lvl_00_start_gate',
    });

    // -------------------------------------------------------------
    // Test 1: Level 1 (Admission Document Packer)
    // -------------------------------------------------------------
    console.log('\n--- Test 1: Level 1 (Admission Document Packer) Verification ---');
    const lvl1Req = createMockRequest(userDoc, { id: 'lvl_01_admission' });
    const lvl1Res = createMockResponse();
    await getWorldLevelById(lvl1Req, lvl1Res);

    assert(lvl1Res.statusCode === 200, 'GET /api/world/levels/lvl_01_admission returns HTTP 200');
    assert(lvl1Res.data.level.challengeType === 'doc_pack', 'Level 1 challengeType is doc_pack');
    assert(lvl1Res.data.level.timerSeconds === null, 'Level 1 timerSeconds is strictly null (timer-free)');
    assert(lvl1Res.data.level.overviewCards.length >= 1, 'Level 1 contains Virtual Senior NPC Overview cards');
    assert(
      lvl1Res.data.level.sourceUrl.includes('admission'),
      'Level 1 has verified official DIU admission source provenance'
    );

    // Complete Level 1
    const comp1Req = createMockRequest(userDoc, { id: 'lvl_01_admission' }, { answers: { q_1_1: '0' } });
    const comp1Res = createMockResponse();
    await completeWorldNode(comp1Req, comp1Res);

    assert(comp1Res.statusCode === 200, 'completeWorldNode for Level 1 returns HTTP 200');
    assert(comp1Res.data.success === true, 'Level 1 marked completed with success: true');
    assert(comp1Res.data.earnedXp === 120, 'Level 1 awards exact server-authoritative +120 XP');
    assert(comp1Res.data.newlyUnlockedIds.includes('lvl_02_payment_reg'), 'Unlocks Level 2: Payment & Registration Plaza');

    // -------------------------------------------------------------
    // Test 2: Level 2 (Payment Sequence & "What If?" NPC Dialogue)
    // -------------------------------------------------------------
    console.log('\n--- Test 2: Level 2 (Sequence Puzzle & NPC Dialogue) Verification ---');
    const lvl2Req = createMockRequest(userDoc, { id: 'lvl_02_payment_reg' });
    const lvl2Res = createMockResponse();
    await getWorldLevelById(lvl2Req, lvl2Res);

    assert(lvl2Res.statusCode === 200, 'GET /api/world/levels/lvl_02_payment_reg returns HTTP 200');
    assert(
      lvl2Res.data.level.challengeType === 'sequence' || lvl2Res.data.level.challengeType === 'sequence_puzzle',
      'Level 2 challengeType is sequence/sequence_puzzle'
    );
    assert(lvl2Res.data.level.timerSeconds === null, 'Level 2 timerSeconds is strictly null');
    assert(lvl2Res.data.level.overviewCards.length >= 1, 'Level 2 has payment and course advising cards');

    // Complete Level 2
    const comp2Req = createMockRequest(userDoc, { id: 'lvl_02_payment_reg' }, { answers: { q_2_1: '0' } });
    const comp2Res = createMockResponse();
    await completeWorldNode(comp2Req, comp2Res);

    assert(comp2Res.statusCode === 200, 'completeWorldNode for Level 2 returns HTTP 200');
    assert(comp2Res.data.success === true, 'Level 2 marked completed with success: true');
    assert(comp2Res.data.earnedXp === 140, 'Level 2 awards exact server-authoritative +140 XP');
    assert(comp2Res.data.newlyUnlockedIds.includes('lvl_03_department_hub'), 'Unlocks Level 3: Department Hub');

    // -------------------------------------------------------------
    // Test 3: Level 3 (Department Hub: 7 Starter Departments & Labs)
    // -------------------------------------------------------------
    console.log('\n--- Test 3: Level 3 (Department Hub & Official Labs) Verification ---');
    const lvl3Req = createMockRequest(userDoc, { id: 'lvl_03_department_hub' });
    const lvl3Res = createMockResponse();
    await getWorldLevelById(lvl3Req, lvl3Res);

    assert(lvl3Res.statusCode === 200, 'GET /api/world/levels/lvl_03_department_hub returns HTTP 200');
    assert(lvl3Res.data.level.timerSeconds === null, 'Level 3 timerSeconds is null');
    assert(lvl3Res.data.level.overviewCards.length >= 1, 'Level 3 contains Department overview cards');

    // Complete Level 3
    const comp3Req = createMockRequest(userDoc, { id: 'lvl_03_department_hub' }, { answers: { q_3_1: '0' } });
    const comp3Res = createMockResponse();
    await completeWorldNode(comp3Req, comp3Res);

    assert(comp3Res.statusCode === 200, 'completeWorldNode for Level 3 returns HTTP 200');
    assert(comp3Res.data.success === true, 'Level 3 marked completed with success: true');
    assert(comp3Res.data.earnedXp === 160, 'Level 3 awards exact server-authoritative +160 XP');
    assert(comp3Res.data.newlyUnlockedIds.includes('lvl_04_open_campus'), 'Unlocks Level 4: Open Campus Hub');

    // -------------------------------------------------------------
    // Test 4: Level 4 (Open Campus Hub & All 7 Free-Choice Sub-Zones)
    // -------------------------------------------------------------
    console.log('\n--- Test 4: Level 4 (Open Campus Hub & 7 Sub-Quests) Verification ---');
    const subZoneIds = [
      'sub_4_1_labs',
      'sub_4_2_clubs',
      'sub_4_3_halls',
      'sub_4_4_green_zone',
      'sub_4_5_food_court',
      'sub_4_6_mosque',
      'sub_4_7_sports',
    ];

    const allLevelsReq = createMockRequest(userDoc);
    const allLevelsRes = createMockResponse();
    await getWorldLevels(allLevelsReq, allLevelsRes);

    assert(allLevelsRes.statusCode === 200, 'GET /api/world/levels returns HTTP 200');
    const returnedLevels = allLevelsRes.data.levels;

    // Verify all 7 subzones exist
    for (const subId of subZoneIds) {
      const sub = returnedLevels.find((l: any) => l.id === subId);
      assert(!!sub, `Sub-zone ${subId} exists in world levels database`);
      assert(sub.parentLevelId === 'lvl_04_open_campus', `${subId} parentLevelId is lvl_04_open_campus`);
      assert(sub.timerSeconds === null, `${subId} timerSeconds is strictly null`);
      assert(sub.rewardXp === 100, `${subId} rewardXp is 100 XP`);
      assert(!!sub.stickerId, `${subId} has collectible Virtual DIU ID stickerId: ${sub?.stickerId}`);
      assert(Array.isArray(sub.position3D) && sub.position3D.length === 3, `${subId} has 3D spatial position`);
    }

    // Complete all 7 sub-zones
    for (const subId of subZoneIds) {
      const subCompReq = createMockRequest(userDoc, { id: subId }, { answers: {} });
      const subCompRes = createMockResponse();
      await completeWorldNode(subCompReq, subCompRes);

      assert(subCompRes.statusCode === 200, `completeWorldNode for ${subId} returns HTTP 200`);
      assert(subCompRes.data.success === true, `${subId} marked completed with success: true`);
      assert(subCompRes.data.earnedXp === 100, `${subId} awarded +100 XP`);
    }

    // -------------------------------------------------------------
    // Test 5: Idempotency & XP Ledger Integrity Check
    // -------------------------------------------------------------
    console.log('\n--- Test 5: Idempotency & XP Integrity Check ---');
    // Try to re-complete sub_4_1_labs
    const dupReq = createMockRequest(userDoc, { id: 'sub_4_1_labs' }, { answers: {} });
    const dupRes = createMockResponse();
    await completeWorldNode(dupReq, dupRes);

    assert(dupRes.statusCode === 200, 'Re-completing returns HTTP 200');
    assert(dupRes.data.alreadyCompleted === true, 'Already completed flag preserved');
    assert(dupRes.data.earnedXp === 0, 'Re-completing awards strictly 0 duplicate XP (idempotent)');

    // Verify PlayerStats total XP
    const stats = await PlayerStats.findOne({ userId: userDoc._id.toString() });
    // Expected: Level 1 (120) + Level 2 (140) + Level 3 (160) + 7 Sub-zones (7 * 100 = 700) = 1120 XP
    assert(stats?.totalXp === 1120, `PlayerStats total XP is exactly 1120 (current: ${stats?.totalXp})`);

    // Verify XP Transactions
    const txCount = await XpTransaction.countDocuments({ userId: userDoc._id.toString() });
    assert(txCount === 10, `Exactly 10 atomic XP transactions recorded in ledger (current: ${txCount})`);

    // Clean up test user
    await User.findByIdAndDelete(userDoc._id);
    await PlayerStats.deleteMany({ userId: userDoc._id.toString() });
    await UserProgress.deleteMany({ userId: userDoc._id.toString() });
    await XpTransaction.deleteMany({ userId: userDoc._id.toString() });

    console.log('\n======================================================');
    console.log(`Step 4 Tests Completed: ${passed} PASSED, ${failed} FAILED`);
    console.log('======================================================\n');

    await mongoose.disconnect();
    process.exit(failed > 0 ? 1 : 0);
  } catch (err: any) {
    console.error('Fatal test error:', err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

runStep4Tests();
