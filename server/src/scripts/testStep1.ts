import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import {
  User,
  WorldLevel,
  UserProgress,
  Department,
  Club,
  SkillNode,
  UserSkillProgress,
  CareerTrack,
  BackpackGuide,
  PlayerStats,
  Badge,
} from '../models/index.js';
import * as authCtrl from '../controllers/authController.js';
import * as onboardingCtrl from '../controllers/onboardingController.js';
import * as worldCtrl from '../controllers/worldController.js';
import * as deptCtrl from '../controllers/departmentController.js';
import * as skillCtrl from '../controllers/skillController.js';
import * as backpackCtrl from '../controllers/backpackController.js';
import * as leaderboardCtrl from '../controllers/leaderboardController.js';
import * as adminCtrl from '../controllers/adminController.js';

// Mock Express response helper
function createMockRes() {
  const res: any = {
    statusCode: 200,
    data: null,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: any) {
      this.data = payload;
      return this;
    },
  };
  return res;
}

let passed = 0;
let failed = 0;

function assert(condition: boolean, msg: string) {
  if (condition) {
    console.log(`  ✓ PASS: ${msg}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${msg}`);
    failed++;
  }
}

async function runStep1Suite() {
  console.log('========================================================');
  console.log('  DIU QUEST v3.0 — STEP 1 VERIFICATION TEST SUITE');
  console.log('========================================================');

  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/diu_quest';
  await mongoose.connect(mongoUri);
  console.log('[Test] Connected to MongoDB Atlas:', mongoose.connection.name);

  try {
    // -----------------------------------------------------------
    // 1. Verify Models & Compound / Unique Indexes (Section 10 Step 1)
    // -----------------------------------------------------------
    console.log('\n--- 1. Testing Models & Compound Indexes ---');
    await Promise.all([
      UserProgress.init(),
      PlayerStats.init(),
      SkillNode.init(),
      WorldLevel.init(),
      Department.init(),
      Club.init(),
      UserSkillProgress.init(),
      CareerTrack.init(),
      BackpackGuide.init(),
    ]);

    const userProgressIndexes = await UserProgress.collection.indexes();
    const hasUserNodeUnique = userProgressIndexes.some(
      (idx) => idx.key && idx.key.userId === 1 && idx.key.nodeId === 1 && idx.unique
    );
    assert(hasUserNodeUnique, 'UserProgress has unique compound index on { userId: 1, nodeId: 1 }');

    const playerStatsIndexes = await PlayerStats.collection.indexes();
    const hasPlayerStatsIndex = playerStatsIndexes.some(
      (idx) => idx.key && idx.key.totalXp === -1 && idx.key.lastXpAt === 1
    );
    assert(hasPlayerStatsIndex, 'PlayerStats has compound index on { totalXp: -1, lastXpAt: 1 }');

    const skillNodeIndexes = await SkillNode.collection.indexes();
    const hasSkillNodeIndex = skillNodeIndexes.some(
      (idx) => idx.key && idx.key.departmentId === 1 && idx.key.year === 1 && idx.key.order === 1
    );
    assert(hasSkillNodeIndex, 'SkillNode has index on { departmentId: 1, year: 1, order: 1 }');

    // -----------------------------------------------------------
    // 2. Dual-Entry Mode & Auto-Bypass Logic (Section 8.1)
    // -----------------------------------------------------------
    console.log('\n--- 2. Testing Dual-Entry Onboarding & Auto-Bypass ---');
    // Create fresher test user
    const fresherUser = await User.findOneAndUpdate(
      { email: 'test.fresher@diu.edu.bd' },
      {
        authUid: 'test_fresher_uid',
        email: 'test.fresher@diu.edu.bd',
        username: 'TestFresher',
        role: 'student',
        entryMode: 'mode_a_fresher',
      },
      { upsert: true, new: true }
    );

    // Create running test user
    const runningUser = await User.findOneAndUpdate(
      { email: 'test.running@diu.edu.bd' },
      {
        authUid: 'test_running_uid',
        email: 'test.running@diu.edu.bd',
        username: 'TestRunning',
        role: 'student',
        entryMode: 'mode_b_running',
        currentYear: 2,
        selectedDepartmentId: 'dept_swe',
      },
      { upsert: true, new: true }
    );

    // Call setEntryMode for runningUser
    const reqRunning: any = {
      user: { dbUser: runningUser },
      body: {
        entryMode: 'mode_b_running',
        currentYear: 2,
        selectedDepartmentId: 'dept_swe',
      },
    };
    const resRunning = createMockRes();
    await onboardingCtrl.setEntryMode(reqRunning, resRunning);
    assert(resRunning.statusCode === 200, 'setEntryMode succeeded for Running Student');
    assert(resRunning.data.bypassedCount >= 2, `Running Student bypassed ${resRunning.data.bypassedCount} onboarding levels`);

    // Verify UserProgress has bypassed status for level_01 and level_02
    const bypassed01 = await UserProgress.findOne({ userId: runningUser._id.toString(), nodeId: 'lvl_01_admission' });
    const bypassed02 = await UserProgress.findOne({ userId: runningUser._id.toString(), nodeId: 'lvl_02_payment_reg' });
    assert(bypassed01?.status === 'bypassed', 'Level 1 status is strictly "bypassed" in UserProgress for Running Student');
    assert(bypassed02?.status === 'bypassed', 'Level 2 status is strictly "bypassed" in UserProgress for Running Student');

    // -----------------------------------------------------------
    // 3. 30-Second Fast Matchmaker Recommendation (Section 8.2)
    // -----------------------------------------------------------
    console.log('\n--- 3. Testing 30-Second Matchmaker Recommendation ---');
    const reqMatchmaker: any = {
      user: { dbUser: fresherUser },
      body: {
        answers: {
          primaryInterest: 'coding, software design, and digital apps',
          careerGoal: 'software engineer in agile teams',
        },
      },
    };
    const resMatchmaker = createMockRes();
    await onboardingCtrl.getMatchmakerRecommendation(reqMatchmaker, resMatchmaker);
    assert(resMatchmaker.statusCode === 200, 'Matchmaker recommendation returned HTTP 200');
    assert(
      resMatchmaker.data.primaryRecommendation.departmentId === 'dept_swe' ||
      resMatchmaker.data.primaryRecommendation.departmentId === 'dept_cse',
      `Matchmaker recommended ${resMatchmaker.data.primaryRecommendation.departmentId} for high code profile`
    );
    assert(resMatchmaker.data.alternativeDepartments.length > 0, 'Matchmaker provides alternative departments');
    assert(resMatchmaker.data.fastTrackDurationSeconds <= 30, 'Matchmaker completed within 30-second target');

    // -----------------------------------------------------------
    // 4. World Levels 0–7 & Zero-Stress Validation (Section 2 & 9)
    // -----------------------------------------------------------
    console.log('\n--- 4. Testing World Levels 0–7 & Zero-Stress Rules ---');
    const reqLevels: any = { user: { dbUser: fresherUser } };
    const resLevels = createMockRes();
    await worldCtrl.getWorldLevels(reqLevels, resLevels);
    assert(resLevels.statusCode === 200, 'getWorldLevels returned HTTP 200');
    assert(resLevels.data.levels.length === 8, `Returned all 8 World Levels (Levels 0–7). Count: ${resLevels.data.levels.length}`);

    // Verify all timers are strictly null
    const allTimersNull = resLevels.data.levels.every((l: any) => l.timerSeconds === null);
    assert(allTimersNull, 'Zero-Stress Rule: timerSeconds is strictly null across all levels');

    // Verify Level 4 (Halls YKSG-1/2/3, RASG-1/2, Zoo, Food Court, Mosque, Sports)
    const level4 = resLevels.data.levels.find((l: any) => l.order === 4);
    assert(level4 !== undefined, 'Level 4 (Campus Life & Community) exists');
    assert(level4.titleEn.includes('Level 4: Open Campus Hub'), 'Level 4 title verified');
    assert(level4.rewardXp === 180, 'Level 4 reward XP verified');
    assert(level4.sourceUrl.includes('daffodilvarsity.edu.bd'), 'Level 4 official provenance verified');

    // -----------------------------------------------------------
    // 5. Node Completion & Idempotent XP / Virtual ID Upgrade
    // -----------------------------------------------------------
    console.log('\n--- 5. Testing Server-Authoritative Node Completion & Idempotency ---');
    // Ensure clean initial state for fresher
    await UserProgress.deleteMany({ userId: fresherUser._id.toString() });
    const { XpTransaction } = await import('../models/XpTransaction.js');
    await XpTransaction.deleteMany({ userId: fresherUser._id.toString() });
    await PlayerStats.findOneAndUpdate(
      { userId: fresherUser._id.toString() },
      { totalXp: 0, level: 1, rankTitle: 'Newcomer', completedNodeCount: 0, stickersCount: 0 },
      { upsert: true }
    );

    const reqComplete: any = {
      params: { id: 'lvl_00_start_gate' },
      user: { dbUser: fresherUser },
      body: { answers: { q_start_01: 'a' } },
    };
    const resComplete1 = createMockRes();
    await worldCtrl.completeWorldNode(reqComplete, resComplete1);
    assert(resComplete1.statusCode === 200, 'First completeWorldNode succeeded');
    assert(resComplete1.data.earnedXp === 100, `Earned 100 XP for Level 0 (awarded: ${resComplete1.data.earnedXp})`);
    assert(resComplete1.data.virtualIdStage === 'applicant_pass', 'Virtual ID stage upgraded to applicant_pass');

    // Test Idempotency: Complete again
    const resComplete2 = createMockRes();
    await worldCtrl.completeWorldNode(reqComplete, resComplete2);
    assert(resComplete2.statusCode === 200, 'Second completeWorldNode returned HTTP 200 (idempotent)');
    assert(resComplete2.data.alreadyCompleted === true, 'alreadyCompleted is true on second completion');
    assert(resComplete2.data.earnedXp === 0, 'Zero duplicate XP awarded on replay');

    // Verify stats in DB
    const updatedStats = await PlayerStats.findOne({ userId: fresherUser._id.toString() });
    assert(updatedStats?.totalXp === 100, `Total XP in DB remains exactly 100 (actual: ${updatedStats?.totalXp})`);

    // -----------------------------------------------------------
    // 6. 7 Starter Departments & Verified Labs (Section 3)
    // -----------------------------------------------------------
    console.log('\n--- 6. Testing 7 Starter Departments & Verified Labs ---');
    const reqDept: any = {};
    const resDept = createMockRes();
    await deptCtrl.getDepartments(reqDept, resDept);
    assert(resDept.statusCode === 200, 'getDepartments returned HTTP 200');
    assert(resDept.data.count === 7, `Returned all 7 Starter Departments (SWE, CSE, BBA, EEE, NFE, LAW, Pharmacy). Count: ${resDept.data.count}`);
    const deptCodes = resDept.data.departments.map((d: any) => d.code);
    assert(deptCodes.includes('SWE') && deptCodes.includes('CSE') && deptCodes.includes('BBA') &&
           deptCodes.includes('EEE') && deptCodes.includes('NFE') && deptCodes.includes('LAW') &&
           deptCodes.includes('PHARM'), 'All 7 department codes verified');

    const sweDept = resDept.data.departments.find((d: any) => d.code === 'SWE');
    assert(sweDept.labs.length >= 2, `SWE has verified labs (found ${sweDept.labs.length})`);
    assert(sweDept.seniorWarnings.length >= 2, `SWE has senior warnings (found ${sweDept.seniorWarnings.length})`);
    assert(sweDept.sourceUrl.includes('daffodilvarsity.edu.bd'), `Official provenance confirmed: ${sweDept.sourceUrl}`);

    // -----------------------------------------------------------
    // 7. Expanded Clubs (Technical & Non-Technical) (Section 4)
    // -----------------------------------------------------------
    console.log('\n--- 7. Testing Expanded Official DIU Clubs ---');
    const reqClubs: any = { query: {} };
    const resClubs = createMockRes();
    await deptCtrl.getClubs(reqClubs, resClubs);
    assert(resClubs.statusCode === 200, 'getClubs returned HTTP 200');
    assert(resClubs.data.clubs.length >= 8, `Returned clubs count: ${resClubs.data.clubs.length}`);

    // Verify DIU CPC 4 wings
    const cpcClub = resClubs.data.clubs.find((c: any) => c.name.includes('CPC'));
    assert(cpcClub !== undefined, 'DIU Computer & Programming Club (CPC) exists');
    assert(cpcClub.subWings.length === 4, `DIU CPC has all 4 official wings (found: ${cpcClub.subWings.length})`);
    const wingIds = cpcClub.subWings.map((w: any) => w.id);
    assert(wingIds.includes('cpc_acm') && wingIds.includes('cpc_dev') &&
           wingIds.includes('cpc_research') && wingIds.includes('cpc_career'),
           'Verified 4 CPC Wings: ACM Task Force, Development, Research & Journal, Career & Industry Collaboration');

    // -----------------------------------------------------------
    // 8. 4-Year Skills & Career Tracks (Section 6 & 7)
    // -----------------------------------------------------------
    console.log('\n--- 8. Testing 4-Year Skills & Career Tracks ---');
    const reqSkills: any = { query: { departmentId: 'dept_swe', year: '1' } };
    const resSkills = createMockRes();
    await skillCtrl.getSkills(reqSkills, resSkills);
    assert(resSkills.statusCode === 200, 'getSkills returned HTTP 200');
    assert(resSkills.data.skills.length >= 2, `SWE Year 1 skills returned (count: ${resSkills.data.skills.length})`);

    const reqCareers: any = { query: { departmentId: 'dept_swe' } };
    const resCareers = createMockRes();
    await skillCtrl.getCareerTracks(reqCareers, resCareers);
    assert(resCareers.statusCode === 200, 'getCareerTracks returned HTTP 200');
    assert(resCareers.data.tracks.length >= 1, `SWE Career Tracks returned (count: ${resCareers.data.tracks.length})`);
    assert(resCareers.data.tracks[0].bossScenario.options.length > 0, 'Career track contains Capstone Boss Scenario');

    // -----------------------------------------------------------
    // 9. Survival Backpack & Bookmarks (Section 5)
    // -----------------------------------------------------------
    console.log('\n--- 9. Testing Campus Survival Backpack & Bookmarks ---');
    const reqBackpack: any = { query: {} };
    const resBackpack = createMockRes();
    await backpackCtrl.getBackpackGuides(reqBackpack, resBackpack);
    assert(resBackpack.statusCode === 200, 'getBackpackGuides returned HTTP 200');
    assert(resBackpack.data.guides.length === 6, `Returned all 6 Survival Backpack Guides. Count: ${resBackpack.data.guides.length}`);
    const guideSlugs = resBackpack.data.guides.map((g: any) => g.slug);
    assert(guideSlugs.includes('blc') && guideSlugs.includes('portal') &&
           guideSlugs.includes('payment') && guideSlugs.includes('bus') &&
           guideSlugs.includes('library') && guideSlugs.includes('cgpa_waiver'),
           'Verified 6 Guide Slugs: BLC, Student Portal, Payment, Shuttle Bus, Library, CGPA Waiver');

    // Test bookmark toggle
    fresherUser.bookmarkedCardIds = [];
    const reqBookmark: any = {
      user: { dbUser: fresherUser },
      body: { cardId: 'blc_card_01' },
    };
    const resBookmark = createMockRes();
    await backpackCtrl.toggleCardBookmark(reqBookmark, resBookmark);
    assert(resBookmark.statusCode === 200, 'toggleCardBookmark returned HTTP 200');
    assert(resBookmark.data.isBookmarked === true, 'Card successfully bookmarked');

    // -----------------------------------------------------------
    // 10. Leaderboards with Deterministic Tie-Breaking (Section 5.2)
    // -----------------------------------------------------------
    console.log('\n--- 10. Testing Leaderboards with Deterministic Tie-Breakers ---');
    // Setup 2 users with identical XP but different lastXpAt to verify secondary tie-breaker
    const timeEarlier = new Date('2026-11-20T10:00:00Z');
    const timeLater = new Date('2026-11-20T12:00:00Z');

    await PlayerStats.findOneAndUpdate(
      { userId: fresherUser._id.toString() },
      { totalXp: 500, weeklyXp: 500, lastXpAt: timeLater, completedNodeCount: 5 }
    );
    await PlayerStats.findOneAndUpdate(
      { userId: runningUser._id.toString() },
      { totalXp: 500, weeklyXp: 500, lastXpAt: timeEarlier, completedNodeCount: 5 }
    );

    const reqLb: any = { query: { scope: 'individual', period: 'all' } };
    const resLb = createMockRes();
    await leaderboardCtrl.getLeaderboard(reqLb, resLb);
    assert(resLb.statusCode === 200, 'getLeaderboard returned HTTP 200');
    const runningEntry = resLb.data.entries.find((e: any) => e.userId === runningUser._id.toString());
    const fresherEntry = resLb.data.entries.find((e: any) => e.userId === fresherUser._id.toString());
    assert(runningEntry !== undefined && fresherEntry !== undefined, 'Both test players appear on individual leaderboard');
    assert(
      runningEntry.rank < fresherEntry.rank,
      `Deterministic Tie-Breaker Verified: Earlier timestamp earned rank #${runningEntry.rank} vs later timestamp rank #${fresherEntry.rank}`
    );

    // Test Department Leaderboard aggregation
    const reqDeptLb: any = { query: { scope: 'department' } };
    const resDeptLb = createMockRes();
    await leaderboardCtrl.getLeaderboard(reqDeptLb, resDeptLb);
    assert(resDeptLb.statusCode === 200, 'Department leaderboard returned HTTP 200');
    assert(resDeptLb.data.entries.length >= 1, `Department leaderboard aggregates active departments (count: ${resDeptLb.data.entries.length})`);

    // -----------------------------------------------------------
    // 11. Admin Operations Suite (Section 11)
    // -----------------------------------------------------------
    console.log('\n--- 11. Testing Admin Operations Suite ---');
    const reqAdminAnalytics: any = { query: {} };
    const resAdminAnalytics = createMockRes();
    await adminCtrl.getAnalytics(reqAdminAnalytics, resAdminAnalytics);
    assert(resAdminAnalytics.statusCode === 200, 'Admin getAnalytics returned HTTP 200');
    assert(
      (resAdminAnalytics.data.metrics?.totalPlayers || resAdminAnalytics.data.totalUsers || 0) >= 2,
      `Admin analytics tracks users (count: ${resAdminAnalytics.data.metrics?.totalPlayers})`
    );

    console.log('\n========================================================');
    console.log(`  STEP 1 TEST SUITE COMPLETE: ${passed} PASSED, ${failed} FAILED`);
    console.log('========================================================');

    if (failed > 0) {
      process.exit(1);
    } else {
      process.exit(0);
    }
  } catch (err: any) {
    console.error('Fatal error in Step 1 Test Suite:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

runStep1Suite();
