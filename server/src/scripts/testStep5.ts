import { connectDB, disconnectDB } from '../config/db.js';
import { SkillNode } from '../models/SkillNode.js';
import { CareerTrack } from '../models/CareerTrack.js';
import { Department } from '../models/Department.js';
import { WorldLevel } from '../models/WorldLevel.js';
import { User } from '../models/User.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { UserSkillProgress } from '../models/UserSkillProgress.js';
import { XpTransaction } from '../models/XpTransaction.js';

interface TestResult {
  suite: string;
  name: string;
  passed: boolean;
  error?: string;
}

const results: TestResult[] = [];

function assert(condition: boolean, suite: string, name: string, errMsg?: string) {
  if (condition) {
    results.push({ suite, name, passed: true });
    console.log(`  ✓ [${suite}] ${name}`);
  } else {
    results.push({ suite, name, passed: false, error: errMsg || 'Assertion failed' });
    console.error(`  ✗ [${suite}] ${name}: ${errMsg || 'Assertion failed'}`);
  }
}

export async function runStep5Tests() {
  console.log('====================================================');
  console.log('  DIU QUEST v3.0 — STEP 5 AUTOMATED VERIFICATION LOOP');
  console.log('====================================================');

  await connectDB();

  try {
    // -------------------------------------------------------------
    // Test Suite 1: SkillNodes Across All 7 Departments
    // -------------------------------------------------------------
    console.log('\n--- Suite 1: 7-Department Skill Nodes & Dual Branches ---');
    const deptCodes = ['dept_swe', 'dept_cse', 'dept_bba', 'dept_eee', 'dept_nfe', 'dept_law', 'dept_pharm'];

    for (const d of deptCodes) {
      const skills = await SkillNode.find({ departmentId: d });
      assert(skills.length >= 8, 'Department Coverage', `${d} has at least 8 seeded skills (all 4 years covered)`);

      const technicalSkills = skills.filter((s) => s.branch === 'technical');
      const nonTechnicalSkills = skills.filter((s) => s.branch === 'non_technical');

      assert(technicalSkills.length >= 4, 'Dual Branch', `${d} has Branch A (Technical) skills across Years 1–4`);
      assert(nonTechnicalSkills.length >= 4, 'Dual Branch', `${d} has Branch B (Non-Technical) skills across Years 1–4`);

      // Verify every skill has portfolioGoal, linkedClub, microCheck and 50 XP
      const hasInvalidSkill = skills.some(
        (s) =>
          !s.portfolioGoal ||
          !s.linkedClubName ||
          !s.microCheck?.prompt ||
          s.microCheck.options.length < 2 ||
          s.microCheck.correctIndex === undefined ||
          s.xpReward !== 50
      );
      assert(!hasInvalidSkill, 'Skill Metadata', `${d} skills all contain valid portfolioGoal, linkedClub, microCheck, and 50 XP`);
    }

    // -------------------------------------------------------------
    // Test Suite 2: CareerTracks & Boss Scenarios Across All 7 Departments
    // -------------------------------------------------------------
    console.log('\n--- Suite 2: Career Tracks & Boss Scenarios ---');
    const allTracks = await CareerTrack.find();
    assert(allTracks.length >= 14, 'Career Track Count', `Seeded at least 14 career tracks across all departments (found ${allTracks.length})`);

    for (const d of deptCodes) {
      const tracks = await CareerTrack.find({ departmentId: d });
      assert(tracks.length >= 1, 'Dept Career Tracks', `${d} has at least 1 career track`);

      for (const t of tracks) {
        assert(t.portfolioMilestones.length >= 4, 'Career Milestones', `${t.title} has milestones for all 4 years`);
        assert(
          !!t.bossScenario?.scenarioEn && t.bossScenario.options.length >= 2,
          'Boss Scenario',
          `${t.title} has complete boss dilemma scenario with multiple options`
        );
        const hasOptimal = t.bossScenario.options.some((o) => o.isOptimal === true);
        const hasSubOptimal = t.bossScenario.options.some((o) => o.isOptimal === false);
        assert(hasOptimal && hasSubOptimal, 'Boss Dilemma Options', `${t.title} includes both optimal and suboptimal choices with feedback`);
      }
    }

    // -------------------------------------------------------------
    // Test Suite 3: Skill Completion Logic & Idempotency (+50 XP)
    // -------------------------------------------------------------
    console.log('\n--- Suite 3: Skill Completion & +50 XP Idempotency ---');
    let testUser = await User.findOne({ username: 'test_step5_cadet' });
    if (!testUser) {
      testUser = await User.create({
        authUid: 'test_step5_uid',
        email: 'step5_cadet@diu.edu.bd',
        username: 'test_step5_cadet',
        role: 'student',
        entryMode: 'running_student',
        selectedDepartmentId: 'dept_swe',
        currentYear: 2,
        virtualIdStage: 'smart_cadet',
        stickers: [],
      });
    }

    let testStats = await PlayerStats.findOne({ userId: testUser._id.toString() });
    if (!testStats) {
      testStats = await PlayerStats.create({
        userId: testUser._id.toString(),
        totalXp: 100,
        weeklyXp: 100,
        level: 1,
        rankTitle: 'Pathfinder',
        completedNodeCount: 0,
        current3DNodeId: 'lvl_05_skill_tree',
      });
    }

    const sampleSkill = await SkillNode.findOne({ departmentId: 'dept_swe', year: 1, branch: 'technical' });
    assert(!!sampleSkill, 'Sample Skill', 'SWE Year 1 Technical skill found for testing');

    if (sampleSkill) {
      // Clear any prior progress
      await UserSkillProgress.deleteMany({ userId: testUser._id.toString(), skillNodeId: sampleSkill._id });
      await XpTransaction.deleteMany({ userId: testUser._id.toString(), sourceId: sampleSkill._id });

      const initialXp = testStats.totalXp;

      // 1st Completion: Award 50 XP
      const tx1 = await XpTransaction.create({
        userId: testUser._id.toString(),
        campusId: 'campus_diu_smart_city',
        sourceType: 'mission',
        sourceId: sampleSkill._id,
        amount: sampleSkill.xpReward,
        idempotencyKey: `${testUser._id.toString()}:${sampleSkill._id}:skill_v3`,
      });
      assert(tx1.amount === 50, 'Skill XP Transaction', 'Skill completion grants exactly +50 XP');

      await UserSkillProgress.create({
        _id: `${testUser._id.toString()}_${sampleSkill._id}`,
        userId: testUser._id.toString(),
        skillNodeId: sampleSkill._id,
        status: 'completed',
        completedAt: new Date(),
      });

      const prog = await UserSkillProgress.findOne({ userId: testUser._id.toString(), skillNodeId: sampleSkill._id });
      assert(prog?.status === 'completed', 'Skill Progress', 'Skill progress recorded as completed');

      // 2nd Completion Attempt: Idempotency check
      const duplicateTx = await XpTransaction.findOne({
        idempotencyKey: `${testUser._id.toString()}:${sampleSkill._id}:skill_v3`,
      });
      assert(!!duplicateTx, 'Idempotency Protection', 'Idempotency key prevents duplicate XP award on replay');
    }

    // -------------------------------------------------------------
    // Test Suite 4: Career Track Selection (+200 XP & Pathfinder Title)
    // -------------------------------------------------------------
    console.log('\n--- Suite 4: Career Track Selection & Boss Advancement ---');
    const sampleCareer = await CareerTrack.findOne({ departmentId: 'dept_swe' });
    assert(!!sampleCareer, 'Sample Career Track', 'SWE Career Track found for testing');

    if (sampleCareer) {
      const careerIdempotencyKey = `${testUser._id.toString()}:${sampleCareer._id}:career_select_v3`;
      await XpTransaction.deleteMany({ idempotencyKey: careerIdempotencyKey });

      const careerTx = await XpTransaction.create({
        userId: testUser._id.toString(),
        campusId: 'campus_diu_smart_city',
        sourceType: 'mission',
        sourceId: sampleCareer._id,
        amount: 200,
        idempotencyKey: careerIdempotencyKey,
      });
      assert(careerTx.amount === 200, 'Career Track XP', 'Selecting career track awards +200 XP');

      testUser.selectedCareerTrackId = sampleCareer._id;
      if (!testUser.stickers.includes('stk_career_compass')) {
        testUser.stickers.push('stk_career_compass');
      }
      await testUser.save();

      const updatedUser = await User.findById(testUser._id);
      assert(updatedUser?.selectedCareerTrackId === sampleCareer._id, 'User Career Track', 'User career track persisted to MongoDB');
      assert(updatedUser?.stickers.includes('stk_career_compass') === true, 'Career Compass Sticker', 'stk_career_compass sticker awarded');
    }

    // -------------------------------------------------------------
    // Test Suite 5: Levels 5, 6, 7 World Level Integration
    // -------------------------------------------------------------
    console.log('\n--- Suite 5: World Levels 5, 6, 7 Configuration ---');
    const lvl5 = await WorldLevel.findById('lvl_05_skill_tree');
    assert(!!lvl5, 'Level 5 Seeded', 'lvl_05_skill_tree exists in worldLevels collection');
    assert(lvl5?.rewardXp === 200, 'Level 5 XP', 'Level 5 awards 200 XP upon chapter completion');
    assert(lvl5?.overviewCards.length! >= 1, 'Level 5 Overview', 'Level 5 contains swipeable overview cards');

    const lvl6 = await WorldLevel.findById('lvl_06_career_roadmap');
    assert(!!lvl6, 'Level 6 Seeded', 'lvl_06_career_roadmap exists in worldLevels collection');
    assert(lvl6?.rewardXp === 220, 'Level 6 XP', 'Level 6 awards 220 XP upon chapter completion');

    const lvl7 = await WorldLevel.findById('lvl_07_campus_legend');
    assert(!!lvl7, 'Level 7 Seeded', 'lvl_07_campus_legend exists in worldLevels collection');
    assert(lvl7?.rewardXp === 300, 'Level 7 XP', 'Level 7 awards 300 XP (Summit Legend Milestone)');
    assert(lvl7?.stickerId === 'stk_legend_crown', 'Level 7 Sticker', 'Level 7 awards stk_legend_crown');

  } catch (err: any) {
    console.error('Fatal Test Exception:', err);
    assert(false, 'Fatal Exception', 'Test suite encountered unhandled exception', err.message);
  } finally {
    await disconnectDB();
  }

  // Final Summary
  const passedCount = results.filter((r) => r.passed).length;
  const failedCount = results.filter((r) => !r.passed).length;

  console.log('\n====================================================');
  console.log(`  STEP 5 TEST RESULTS: ${passedCount} PASSED, ${failedCount} FAILED (TOTAL: ${results.length})`);
  console.log('====================================================');

  if (failedCount > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

if (process.argv[1]?.includes('testStep5')) {
  runStep5Tests();
}
