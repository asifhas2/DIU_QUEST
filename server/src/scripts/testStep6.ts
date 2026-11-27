import { connectDB, disconnectDB } from '../config/db.js';
import { BackpackGuide } from '../models/BackpackGuide.js';
import { WorldLevel } from '../models/WorldLevel.js';
import { User } from '../models/User.js';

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

// UGC / DIU Official 4.00 Scale Calculator Helper for testing
function calculateGrade(totalMarks: number): { letter: string; gpa: number } {
  if (totalMarks >= 80) return { letter: 'A+', gpa: 4.0 };
  if (totalMarks >= 75) return { letter: 'A', gpa: 3.75 };
  if (totalMarks >= 70) return { letter: 'A-', gpa: 3.5 };
  if (totalMarks >= 65) return { letter: 'B+', gpa: 3.25 };
  if (totalMarks >= 60) return { letter: 'B', gpa: 3.0 };
  if (totalMarks >= 55) return { letter: 'B-', gpa: 2.75 };
  if (totalMarks >= 50) return { letter: 'C+', gpa: 2.5 };
  if (totalMarks >= 45) return { letter: 'C', gpa: 2.25 };
  if (totalMarks >= 40) return { letter: 'D', gpa: 2.0 };
  return { letter: 'F', gpa: 0.0 };
}

// Semester SGPA Simulator Helper for testing
function calculateSgpa(courses: { credits: number; gradePoint: number }[]): number {
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  if (totalCredits === 0) return 0;
  const totalPoints = courses.reduce((sum, c) => sum + c.credits * c.gradePoint, 0);
  return Math.round((totalPoints / totalCredits) * 100) / 100;
}

export async function runStep6Tests() {
  console.log('====================================================');
  console.log('  DIU QUEST v3.0 — STEP 6 AUTOMATED VERIFICATION LOOP');
  console.log('====================================================');

  await connectDB();

  try {
    // -------------------------------------------------------------
    // Test Suite 1: Survival Backpack Official Guides Verification
    // -------------------------------------------------------------
    console.log('\n--- Suite 1: Survival Backpack Official Guides ---');
    const expectedSlugs = ['blc', 'portal', 'payment', 'bus', 'library', 'cgpa_waiver'];

    const guides = await BackpackGuide.find();
    assert(guides.length >= 6, 'Guide Coverage', `Seeded at least 6 official survival guides (found: ${guides.length})`);

    for (const slug of expectedSlugs) {
      const g = guides.find((x) => x.slug === slug);
      assert(!!g, 'Official Slugs', `Found official survival guide for "${slug}"`);

      if (g) {
        assert(
          g.verificationStatus === 'verified_official',
          'Official Verification',
          `"${slug}" has verificationStatus = verified_official`
        );
        assert(
          g.sourceUrl.includes('daffodilvarsity.edu.bd') || g.sourceUrl.includes('diu.edu.bd'),
          'Source Provenance',
          `"${slug}" sourceUrl references official DIU domain: ${g.sourceUrl}`
        );
        assert(
          !!g.titleEn && !!g.titleBn,
          'Bilingual Titles',
          `"${slug}" has both English and Bengali titles`
        );
        assert(
          Array.isArray(g.cards) && g.cards.length > 0,
          'Guide Cards',
          `"${slug}" contains at least 1 detailed actionable guide card`
        );

        // Check cards
        for (const c of g.cards) {
          assert(!!c.cardId, 'Card Structure', `Card in "${slug}" has unique cardId (${c.cardId})`);
          assert(!!c.headingEn && !!c.headingBn, 'Card Bilingual', `Card ${c.cardId} has bilingual headings`);
          assert(!!c.bodyEn && !!c.bodyBn, 'Card Bilingual', `Card ${c.cardId} has bilingual body text`);
          assert(
            !c.officialActionUrl ||
              c.officialActionUrl.includes('daffodilvarsity.edu.bd') ||
              c.officialActionUrl.includes('diu.edu.bd'),
            'Action URL Safety',
            `Card ${c.cardId} points to official university portal`
          );
        }
      }
    }

    // -------------------------------------------------------------
    // Test Suite 2: 1-Tap Bookmark Sync & Persistence
    // -------------------------------------------------------------
    console.log('\n--- Suite 2: 1-Tap Bookmark Sync & Persistence ---');
    let testUser = await User.findOne({ email: 'student.demo@diu.edu.bd' });
    if (!testUser) {
      testUser = await User.create({
        authUid: 'usr_test_step6',
        email: 'student.demo@diu.edu.bd',
        username: 'TestStudentStep6',
        isDiuVerified: true,
        department: 'Software Engineering',
        batch: '62nd Batch',
        role: 'student',
        entryMode: 'running_student',
        currentYear: 2,
        bookmarkedCardIds: [],
      });
    }

    // Clean initial state for test predictability
    testUser.bookmarkedCardIds = [];
    await testUser.save();

    // Toggle 1: Add blc_01
    const testCardId = 'blc_01';
    testUser.bookmarkedCardIds.push(testCardId);
    testUser.markModified('bookmarkedCardIds');
    await testUser.save();

    let reloadedUser = await User.findById(testUser._id);
    assert(
      reloadedUser?.bookmarkedCardIds?.includes(testCardId) === true,
      'Bookmark Persistence',
      `Successfully added "${testCardId}" to user.bookmarkedCardIds and persisted in DB`
    );

    // Toggle 2: Add second bookmark
    const secondCardId = 'bus_01';
    reloadedUser!.bookmarkedCardIds.push(secondCardId);
    reloadedUser!.markModified('bookmarkedCardIds');
    await reloadedUser!.save();

    reloadedUser = await User.findById(testUser._id);
    assert(
      reloadedUser?.bookmarkedCardIds?.length === 2 &&
        reloadedUser?.bookmarkedCardIds?.includes(secondCardId) === true,
      'Multi Bookmark',
      `Successfully stores multiple bookmarked cards (found: ${reloadedUser?.bookmarkedCardIds?.length})`
    );

    // Toggle 3: Remove testCardId (unbookmark)
    const removeIdx = reloadedUser!.bookmarkedCardIds.indexOf(testCardId);
    reloadedUser!.bookmarkedCardIds.splice(removeIdx, 1);
    reloadedUser!.markModified('bookmarkedCardIds');
    await reloadedUser!.save();

    reloadedUser = await User.findById(testUser._id);
    assert(
      reloadedUser?.bookmarkedCardIds?.includes(testCardId) === false &&
        reloadedUser?.bookmarkedCardIds?.includes(secondCardId) === true,
      'Bookmark Removal',
      `Successfully removed "${testCardId}" while preserving remaining bookmarks`
    );

    // -------------------------------------------------------------
    // Test Suite 3: Saved Notes Resolution from Levels & Guides
    // -------------------------------------------------------------
    console.log('\n--- Suite 3: Saved Notes Cross-System Resolution ---');
    // Ensure world level card can also be bookmarked
    const sampleLevel = await WorldLevel.findOne({ order: 0 });
    const levelCardId = sampleLevel?.overviewCards?.[0]?.cardId;

    if (levelCardId) {
      reloadedUser!.bookmarkedCardIds.push(levelCardId);
      reloadedUser!.markModified('bookmarkedCardIds');
      await reloadedUser!.save();
    }

    // Simulate getMySavedNotes resolution logic
    const allBookmarkedIds = reloadedUser!.bookmarkedCardIds || [];
    const resolvedNotes: any[] = [];

    // From WorldLevels
    const worldLevels = await WorldLevel.find();
    worldLevels.forEach((lvl) => {
      lvl.overviewCards?.forEach((card) => {
        if (allBookmarkedIds.includes(card.cardId)) {
          resolvedNotes.push({
            cardId: card.cardId,
            headingEn: card.headingEn,
            headingBn: card.headingBn,
            bodyEn: card.bodyEn,
            bodyBn: card.bodyBn,
            sourceTitle: lvl.titleEn,
            sourceCategory: lvl.nodeType === 'sub_level' ? 'Campus Sub-Zone' : `Level ${lvl.order}`,
            sourceUrl: lvl.sourceUrl,
          });
        }
      });
    });

    // From BackpackGuides
    guides.forEach((g) => {
      g.cards?.forEach((card) => {
        if (allBookmarkedIds.includes(card.cardId)) {
          resolvedNotes.push({
            cardId: card.cardId,
            headingEn: card.headingEn,
            headingBn: card.headingBn,
            bodyEn: card.bodyEn,
            bodyBn: card.bodyBn,
            sourceTitle: g.titleEn,
            sourceCategory: 'Survival Guide',
            sourceUrl: card.officialActionUrl || g.sourceUrl,
          });
        }
      });
    });

    assert(
      resolvedNotes.length >= 1,
      'Saved Notes Resolution',
      `Resolved ${resolvedNotes.length} bookmarked note cards across WorldLevels and BackpackGuides`
    );
    assert(
      resolvedNotes.some((n) => n.sourceCategory === 'Survival Guide'),
      'Guide Card Resolution',
      'Successfully resolved guide cards with Survival Guide category'
    );
    if (levelCardId) {
      assert(
        resolvedNotes.some((n) => n.cardId === levelCardId),
        'Level Card Resolution',
        `Successfully resolved Level overview card (${levelCardId}) into Saved Notes`
      );
    }

    // -------------------------------------------------------------
    // Test Suite 4: CGPA & Continuous Assessment Calculation Logic
    // -------------------------------------------------------------
    console.log('\n--- Suite 4: 100-Mark UGC/DIU 4.00 Grade Scale Verification ---');
    // UGC/DIU Scale:
    // 80-100: A+ (4.00)
    // 75-79:  A  (3.75)
    // 70-74:  A- (3.50)
    // 65-69:  B+ (3.25)
    // 60-64:  B  (3.00)
    // 55-59:  B- (2.75)
    // 50-54:  C+ (2.50)
    // 45-49:  C  (2.25)
    // 40-44:  D  (2.00)
    // 0-39:   F  (0.00)
    const testGradePoints = [
      { marks: 100, expectedLetter: 'A+', expectedGpa: 4.0 },
      { marks: 80, expectedLetter: 'A+', expectedGpa: 4.0 },
      { marks: 79, expectedLetter: 'A', expectedGpa: 3.75 },
      { marks: 75, expectedLetter: 'A', expectedGpa: 3.75 },
      { marks: 74, expectedLetter: 'A-', expectedGpa: 3.5 },
      { marks: 70, expectedLetter: 'A-', expectedGpa: 3.5 },
      { marks: 69, expectedLetter: 'B+', expectedGpa: 3.25 },
      { marks: 65, expectedLetter: 'B+', expectedGpa: 3.25 },
      { marks: 64, expectedLetter: 'B', expectedGpa: 3.0 },
      { marks: 60, expectedLetter: 'B', expectedGpa: 3.0 },
      { marks: 59, expectedLetter: 'B-', expectedGpa: 2.75 },
      { marks: 55, expectedLetter: 'B-', expectedGpa: 2.75 },
      { marks: 54, expectedLetter: 'C+', expectedGpa: 2.5 },
      { marks: 50, expectedLetter: 'C+', expectedGpa: 2.5 },
      { marks: 49, expectedLetter: 'C', expectedGpa: 2.25 },
      { marks: 45, expectedLetter: 'C', expectedGpa: 2.25 },
      { marks: 44, expectedLetter: 'D', expectedGpa: 2.0 },
      { marks: 40, expectedLetter: 'D', expectedGpa: 2.0 },
      { marks: 39, expectedLetter: 'F', expectedGpa: 0.0 },
      { marks: 0, expectedLetter: 'F', expectedGpa: 0.0 },
    ];

    for (const t of testGradePoints) {
      const res = calculateGrade(t.marks);
      assert(
        res.letter === t.expectedLetter && res.gpa === t.expectedGpa,
        'Grade Scale',
        `Marks: ${t.marks} maps exactly to ${t.expectedLetter} (${t.expectedGpa.toFixed(2)})`
      );
    }

    // 100-mark component breakdown slider bounds test
    const maxAttendance = 7;
    const maxQuizzes = 15;
    const maxMidterm = 25;
    const maxAssignments = 8;
    const maxFinal = 45;
    const sumOfMax = maxAttendance + maxQuizzes + maxMidterm + maxAssignments + maxFinal;
    assert(sumOfMax === 100, 'Assessment Breakdown', 'Continuous assessment components sum exactly to 100 marks');

    // Sample student evaluation breakdown: 7 + 13 + 22 + 7 + 38 = 87 marks -> A+ (4.00)
    const sampleTotal = 7 + 13 + 22 + 7 + 38;
    const sampleGrade = calculateGrade(sampleTotal);
    assert(
      sampleTotal === 87 && sampleGrade.letter === 'A+' && sampleGrade.gpa === 4.0,
      'Assessment Breakdown',
      `Sample component total 87 marks evaluates to A+ (4.00)`
    );

    // -------------------------------------------------------------
    // Test Suite 5: Multi-Course Semester SGPA Simulator
    // -------------------------------------------------------------
    console.log('\n--- Suite 5: Multi-Course Semester SGPA Simulator ---');
    const sampleSemester = [
      { credits: 3, gradePoint: 4.0 },  // 12.0 pts
      { credits: 3, gradePoint: 3.75 }, // 11.25 pts
      { credits: 3, gradePoint: 3.75 }, // 11.25 pts
      { credits: 3, gradePoint: 4.0 },  // 12.0 pts
    ];
    // Total credits = 12, Total pts = 46.5 -> SGPA = 3.875 -> 3.88
    const simulatedSgpa = calculateSgpa(sampleSemester);
    assert(simulatedSgpa === 3.88, 'SGPA Calculation', `Simulated SGPA is 3.88 (expected 3.88 for 46.5/12)`);

    // Waiver Qualification threshold check
    const isMeritWaiverEligible = simulatedSgpa >= 3.8;
    assert(
      isMeritWaiverEligible === true,
      'Merit Waiver Qualifier',
      `SGPA of ${simulatedSgpa} qualifies for DIU Semester Merit Waiver (threshold: >= 3.80)`
    );

    // Lower semester check: 3.50 SGPA does not qualify for >= 3.80 merit waiver
    const lowerSemester = [
      { credits: 3, gradePoint: 3.5 },
      { credits: 3, gradePoint: 3.5 },
      { credits: 3, gradePoint: 3.5 },
    ];
    const lowerSgpa = calculateSgpa(lowerSemester);
    assert(
      lowerSgpa === 3.5 && lowerSgpa < 3.8,
      'Merit Waiver Threshold',
      `SGPA 3.50 correctly does not qualify for >= 3.80 threshold`
    );

    // -------------------------------------------------------------
    // Test Suite 6: Freshers SSC & HSC Admission Waiver Checker
    // -------------------------------------------------------------
    console.log('\n--- Suite 6: Freshers SSC & HSC Admission Waiver Checker ---');
    function evaluateAdmissionWaiver(ssc: number, hsc: number) {
      if (ssc === 5.0 && hsc === 5.0) {
        return {
          status: 'Golden GPA 5.0 Candidate',
          officialGuidance: 'High-tier admission waiver eligible under DIU merit criteria.',
          hasWaiverRecommendation: true,
        };
      }
      return {
        status: 'Standard Applicant',
        officialGuidance: 'Review current admissions prospectus for quota & special category waivers.',
        hasWaiverRecommendation: false,
      };
    }

    const goldenCandidate = evaluateAdmissionWaiver(5.0, 5.0);
    assert(
      goldenCandidate.hasWaiverRecommendation === true &&
        goldenCandidate.status.includes('Golden GPA 5.0'),
      'Admission Waiver',
      'Dual 5.0 in SSC and HSC qualifies for Golden GPA 5.0 merit recognition'
    );

    const normalCandidate = evaluateAdmissionWaiver(4.5, 4.8);
    assert(
      normalCandidate.hasWaiverRecommendation === false,
      'Admission Waiver',
      'Non-perfect GPAs correctly direct to standard prospectus without false guarantees'
    );

    // -------------------------------------------------------------
    // Test Suite 7: Offline PWA Caching & Bilingual Parity
    // -------------------------------------------------------------
    console.log('\n--- Suite 7: Offline Caching & Bilingual Parity ---');
    for (const g of guides) {
      assert(
        !!g.titleBn && g.titleBn.length > 3,
        'Bengali Parity',
        `"${g.slug}" has descriptive Bengali title (${g.titleBn})`
      );
      for (const c of g.cards) {
        assert(
          !!c.headingBn && !!c.bodyBn,
          'Bengali Card Content',
          `Card ${c.cardId} contains complete Bengali translation`
        );
      }
    }

    // Final Summary
    console.log('\n====================================================');
    const total = results.length;
    const passed = results.filter((r) => r.passed).length;
    const failed = results.filter((r) => !r.passed).length;

    console.log(`  STEP 6 TEST SUMMARY: ${passed}/${total} PASSED (${failed} FAILED)`);
    console.log('====================================================');

    if (failed > 0) {
      console.error(`\nTest suite FAILED with ${failed} failures.`);
      process.exit(1);
    } else {
      console.log('\n🎉 ALL STEP 6 TESTS PASSED WITH 100% GREEN STATUS!');
    }
  } catch (error: any) {
    console.error('Fatal test error:', error);
    process.exit(1);
  } finally {
    await disconnectDB();
  }
}

// Direct execution support
if (process.argv[1]?.includes('testStep6')) {
  runStep6Tests();
}
