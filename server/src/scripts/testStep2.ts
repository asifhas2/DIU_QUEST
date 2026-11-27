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
  BackpackGuide,
  PlayerStats,
} from '../models/index.js';
import * as onboardingCtrl from '../controllers/onboardingController.js';
import * as backpackCtrl from '../controllers/backpackController.js';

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

async function runStep2Tests() {
  console.log('====================================================');
  console.log('DIU QUEST v3.0 — Step 2 Automated Test Verification');
  console.log('====================================================\n');

  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/diu_quest';
  await mongoose.connect(mongoUri);
  console.log(`Connected to MongoDB: ${mongoUri}\n`);

  try {
    // ----------------------------------------------------
    // TEST 1: Dual-Entry Gate — Mode A (New Applicant)
    // ----------------------------------------------------
    console.log('[SUITE 1] Level 0 Dual-Entry Gate — Mode A (New Applicant)');
    const testApplicantUid = `test_applicant_${Date.now()}`;
    const testApplicant = await User.create({
      _id: new mongoose.Types.ObjectId(),
      authUid: testApplicantUid,
      email: `applicant_${Date.now()}@example.com`,
      username: `Applicant_${Date.now()}`,
      avatarId: 'AP',
      entryMode: 'applicant',
      virtualIdStage: 'applicant_pass',
    });

    const mockReqModeA: any = {
      user: { dbUser: testApplicant },
      body: {
        entryMode: 'mode_a_fresher',
      },
    };
    const mockResModeA = createMockRes();

    await onboardingCtrl.setEntryMode(mockReqModeA, mockResModeA);

    assert(mockResModeA.statusCode === 200, 'setEntryMode responds with 200 for Mode A');
    assert(mockResModeA.data?.entryMode === 'applicant', 'entryMode stored as applicant');
    assert(mockResModeA.data?.virtualIdStage === 'applicant_pass', 'virtualIdStage is applicant_pass');
    assert(mockResModeA.data?.bypassedCount === 0, 'bypassedCount is 0 for Mode A');

    // Check DB UserProgress records
    const lvl0ProgressA = await UserProgress.findOne({ userId: testApplicant._id.toString(), nodeId: 'lvl_00_start_gate' });
    assert(lvl0ProgressA?.status === 'completed', 'lvl_00_start_gate marked completed for Mode A');

    const lvl1ProgressA = await UserProgress.findOne({ userId: testApplicant._id.toString(), nodeId: 'lvl_01_admission' });
    assert(lvl1ProgressA?.status === 'available', 'lvl_01_admission unlocked as available for Mode A');

    const statsA = await PlayerStats.findOne({ userId: testApplicant._id.toString() });
    assert(statsA?.current3DNodeId === 'lvl_01_admission', 'PlayerStats current3DNodeId points to lvl_01_admission');

    // ----------------------------------------------------
    // TEST 2: Dual-Entry Gate — Mode B (Running DIU Student)
    // ----------------------------------------------------
    console.log('\n[SUITE 2] Level 0 Dual-Entry Gate — Mode B (Running DIU Student Auto-Bypass)');
    const testRunningUid = `test_running_${Date.now()}`;
    const testRunningStudent = await User.create({
      _id: new mongoose.Types.ObjectId(),
      authUid: testRunningUid,
      email: `student_${Date.now()}@diu.edu.bd`,
      username: `DIUStudent_${Date.now()}`,
      avatarId: 'ST',
      isDiuVerified: true,
      entryMode: 'applicant',
    });

    const mockReqModeB: any = {
      user: { dbUser: testRunningStudent },
      body: {
        entryMode: 'mode_b_running',
        selectedDepartmentId: 'dept_swe',
        currentYear: 2,
      },
    };
    const mockResModeB = createMockRes();

    await onboardingCtrl.setEntryMode(mockReqModeB, mockResModeB);

    assert(mockResModeB.statusCode === 200, 'setEntryMode responds with 200 for Mode B');
    assert(mockResModeB.data?.entryMode === 'running_student', 'entryMode stored as running_student');
    assert(mockResModeB.data?.currentYear === 2, 'currentYear stored as 2');
    assert(mockResModeB.data?.selectedDepartmentId === 'dept_swe', 'selectedDepartmentId stored as dept_swe');
    assert(mockResModeB.data?.virtualIdStage === 'active_student', 'virtualIdStage is active_student');
    assert(mockResModeB.data?.bypassedCount === 2, 'bypassedCount is 2 for Mode B');
    assert(mockResModeB.data?.nextUnlockedNodeId === 'lvl_03_department_hub', 'nextUnlockedNodeId is lvl_03_department_hub');

    // Check DB UserProgress records for auto-bypass
    const lvl1ProgressB = await UserProgress.findOne({ userId: testRunningStudent._id.toString(), nodeId: 'lvl_01_admission' });
    assert(lvl1ProgressB?.status === 'bypassed', 'lvl_01_admission status is strictly bypassed');

    const lvl2ProgressB = await UserProgress.findOne({ userId: testRunningStudent._id.toString(), nodeId: 'lvl_02_payment_reg' });
    assert(lvl2ProgressB?.status === 'bypassed', 'lvl_02_payment_reg status is strictly bypassed');

    const lvl3ProgressB = await UserProgress.findOne({ userId: testRunningStudent._id.toString(), nodeId: 'lvl_03_department_hub' });
    assert(lvl3ProgressB?.status === 'available', 'lvl_03_department_hub is unlocked as available');

    const statsB = await PlayerStats.findOne({ userId: testRunningStudent._id.toString() });
    assert(statsB?.current3DNodeId === 'lvl_03_department_hub', 'PlayerStats current3DNodeId jumps to lvl_03_department_hub');

    // ----------------------------------------------------
    // TEST 3: Mode Switching & Idempotency
    // ----------------------------------------------------
    console.log('\n[SUITE 3] Gate Re-entry & Idempotency');
    const mockReqReentry: any = {
      user: { dbUser: testRunningStudent },
      body: {
        entryMode: 'running_student',
        selectedDepartmentId: 'dept_cse',
        currentYear: 3,
      },
    };
    const mockResReentry = createMockRes();
    await onboardingCtrl.setEntryMode(mockReqReentry, mockResReentry);

    assert(mockResReentry.statusCode === 200, 'Re-running setEntryMode succeeds with 200');
    assert(testRunningStudent.selectedDepartmentId === 'dept_cse', 'Department safely updated to dept_cse');
    assert(testRunningStudent.currentYear === 3, 'currentYear safely updated to 3');

    // ----------------------------------------------------
    // TEST 4: Power-Up 1: 30-Sec Department & Club Matchmaker
    // ----------------------------------------------------
    console.log('\n[SUITE 4] Power-Up 1: 30-Sec 7-Department & Club Matchmaker');

    // SWE Match Profile
    const mockReqSwe: any = {
      user: { dbUser: testRunningStudent },
      body: {
        answers: {
          primaryInterest: 'practical web and mobile apps coding in agile teams',
          workStyle: 'collaborative_coding',
          careerGoal: 'senior full-stack product engineer',
          campusVibe: 'coding_hackathon',
        },
      },
    };
    const mockResSwe = createMockRes();
    await onboardingCtrl.getMatchmakerRecommendation(mockReqSwe, mockResSwe);

    assert(mockResSwe.statusCode === 200, 'Matchmaker returns 200');
    assert(mockResSwe.data?.recommendedDeptId === 'dept_swe', 'Recommends Software Engineering (SWE) for dev profile');
    assert(Array.isArray(mockResSwe.data?.topClubs), 'Returns topClubs array');
    assert(mockResSwe.data?.topClubs.some((c: any) => c.id === 'club_cpc' || c.id === 'club_diusec'), 'Recommends DIU CPC or DIUSEC for SWE profile');
    assert(Boolean(mockResSwe.data?.rationaleEn), 'Provides English rationale');
    assert(Boolean(mockResSwe.data?.rationaleBn), 'Provides Bengali rationale');

    // LAW Match Profile
    const mockReqLaw: any = {
      user: { dbUser: testRunningStudent },
      body: {
        answers: {
          primaryInterest: 'human rights justice and corporate law',
          workStyle: 'courtroom_debating',
          careerGoal: 'supreme court advocate or corporate lawyer',
          campusVibe: 'debating_parliament',
        },
      },
    };
    const mockResLaw = createMockRes();
    await onboardingCtrl.getMatchmakerRecommendation(mockReqLaw, mockResLaw);
    assert(mockResLaw.statusCode === 200, 'Matchmaker returns 200 for Law profile');
    assert(mockResLaw.data?.recommendedDeptId === 'dept_law', 'Recommends Department of Law for legal profile');
    assert(mockResLaw.data?.topClubs.some((c: any) => c.id === 'club_dmcs' || c.id === 'club_debating'), 'Recommends Moot Court Society or Debating Club');

    // Pharmacy Match Profile
    const mockReqPharm: any = {
      user: { dbUser: testRunningStudent },
      body: {
        answers: {
          primaryInterest: 'medicinal chemistry and pharma quality research',
          workStyle: 'pharma_lab',
          careerGoal: 'pharma scientist or hospital clinical pharmacist',
          campusVibe: 'scientific_lab',
        },
      },
    };
    const mockResPharm = createMockRes();
    await onboardingCtrl.getMatchmakerRecommendation(mockReqPharm, mockResPharm);
    assert(mockResPharm.statusCode === 200, 'Matchmaker returns 200 for Pharmacy profile');
    assert(mockResPharm.data?.recommendedDeptId === 'dept_pharm', 'Recommends Department of Pharmacy for pharma profile');

    // ----------------------------------------------------
    // TEST 5: Power-Up 2: Evolving Virtual DIU ID Card & Stickers
    // ----------------------------------------------------
    console.log('\n[SUITE 5] Power-Up 2: Evolving Virtual DIU Student ID Card');

    // Test sticker collection progression
    testRunningStudent.stickers = ['stk_start_compass', 'stk_admission_seal', 'stk_dept_insignia'];
    testRunningStudent.virtualIdStage = 'department_specialist';
    await testRunningStudent.save();

    const refreshedStudent = await User.findById(testRunningStudent._id);
    assert(refreshedStudent?.virtualIdStage === 'department_specialist', 'Virtual ID stage upgraded to department_specialist');
    assert(refreshedStudent?.stickers.length === 3, 'Persisted 3 collected stickers');
    assert(Boolean(refreshedStudent?.stickers.includes('stk_dept_insignia')), 'Department insignia sticker verified in collection');

    // Test Survival Backpack bookmarking
    const sampleGuide = await BackpackGuide.findOne();
    const cardIdToBookmark = sampleGuide?.cards?.[0]?.cardId || 'card_bus_01';

    const mockReqBookmark: any = {
      user: { dbUser: refreshedStudent },
      body: { cardId: cardIdToBookmark },
    };
    const mockResBookmark = createMockRes();
    await backpackCtrl.toggleCardBookmark(mockReqBookmark, mockResBookmark);

    assert(mockResBookmark.statusCode === 200, 'toggleCardBookmark returns 200');
    assert(mockResBookmark.data?.bookmarkedCardIds?.includes(cardIdToBookmark), 'Card successfully added to backpack bookmarks');

    // ----------------------------------------------------
    // CLEANUP
    // ----------------------------------------------------
    await User.deleteMany({ _id: { $in: [testApplicant._id, testRunningStudent._id] } });
    await UserProgress.deleteMany({ userId: { $in: [testApplicant._id.toString(), testRunningStudent._id.toString()] } });
    await PlayerStats.deleteMany({ userId: { $in: [testApplicant._id.toString(), testRunningStudent._id.toString()] } });

    console.log('\n====================================================');
    console.log(`Step 2 Tests Completed: ${passed} passed, ${failed} failed`);
    console.log('====================================================');

    if (failed > 0) {
      process.exit(1);
    }
  } catch (err) {
    console.error('Test execution failed with error:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

runStep2Tests();
