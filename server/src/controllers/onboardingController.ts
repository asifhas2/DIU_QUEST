import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { User } from '../models/User.js';
import { UserProgress } from '../models/UserProgress.js';
import { PlayerStats } from '../models/PlayerStats.js';

// POST /api/onboarding/entry-mode
// Dual-Entry Gate (Level 0): Mode A (New Applicant) vs Mode B (Running Student)
export async function setEntryMode(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(404).json({ error: 'User profile not found' });
      return;
    }

    const { entryMode, selectedDepartmentId, currentYear } = req.body || {};

    const normalizedMode =
      entryMode === 'mode_b_running' || entryMode === 'running_student'
        ? 'running_student'
        : entryMode === 'mode_a_fresher' || entryMode === 'applicant'
          ? 'applicant'
          : null;

    if (!normalizedMode) {
      res.status(400).json({ error: "Invalid entryMode. Must be 'applicant'/'mode_a_fresher' or 'running_student'/'mode_b_running'" });
      return;
    }

    user.entryMode = normalizedMode as any;
    if (selectedDepartmentId) user.selectedDepartmentId = selectedDepartmentId;
    if (currentYear) user.currentYear = currentYear;

    const userId = user._id.toString();

    // Mark Level 0 (Start Gate) as completed
    await UserProgress.findOneAndUpdate(
      { userId, nodeId: 'lvl_00_start_gate' },
      {
        _id: `${userId}_lvl_00_start_gate`,
        userId,
        nodeId: 'lvl_00_start_gate',
        status: 'completed',
        overviewCompleted: true,
        completedAt: new Date(),
      },
      { upsert: true, new: true }
    );

    if (normalizedMode === 'running_student') {
      // Auto-bypass Levels 1 and 2 for Running Students
      user.virtualIdStage = 'active_student';

      await UserProgress.findOneAndUpdate(
        { userId, nodeId: 'lvl_01_admission' },
        {
          _id: `${userId}_lvl_01_admission`,
          userId,
          nodeId: 'lvl_01_admission',
          status: 'bypassed',
          overviewCompleted: true,
          completedAt: new Date(),
        },
        { upsert: true }
      );

      await UserProgress.findOneAndUpdate(
        { userId, nodeId: 'lvl_02_payment_reg' },
        {
          _id: `${userId}_lvl_02_payment_reg`,
          userId,
          nodeId: 'lvl_02_payment_reg',
          status: 'bypassed',
          overviewCompleted: true,
          completedAt: new Date(),
        },
        { upsert: true }
      );

      // Unlock Level 3 (Department Hub)
      await UserProgress.findOneAndUpdate(
        { userId, nodeId: 'lvl_03_department_hub' },
        {
          _id: `${userId}_lvl_03_department_hub`,
          userId,
          nodeId: 'lvl_03_department_hub',
          status: 'available',
        },
        { upsert: true }
      );

      await PlayerStats.findOneAndUpdate(
        { userId },
        { current3DNodeId: 'lvl_03_department_hub' },
        { upsert: true }
      );
    } else {
      // Mode A (New Applicant): start sequentially at Level 1
      user.virtualIdStage = 'applicant_pass';

      await UserProgress.findOneAndUpdate(
        { userId, nodeId: 'lvl_01_admission' },
        {
          _id: `${userId}_lvl_01_admission`,
          userId,
          nodeId: 'lvl_01_admission',
          status: 'available',
        },
        { upsert: true }
      );

      await PlayerStats.findOneAndUpdate(
        { userId },
        { current3DNodeId: 'lvl_01_admission' },
        { upsert: true }
      );
    }

    await user.save();

    res.status(200).json({
      message: `Entry mode configured: ${normalizedMode}`,
      success: true,
      entryMode: user.entryMode,
      bypassedCount: normalizedMode === 'running_student' ? 2 : 0,
      virtualIdStage: user.virtualIdStage,
      selectedDepartmentId: user.selectedDepartmentId,
      currentYear: user.currentYear,
      nextUnlockedNodeId: normalizedMode === 'running_student' ? 'lvl_03_department_hub' : 'lvl_01_admission',
    });
  } catch (err: any) {
    console.error('[setEntryMode] Error:', err);
    res.status(500).json({ error: 'Internal server error setting entry mode' });
  }
}

// POST /api/matchmaker/recommend
// 30-Second 7-Department & Club Matchmaker (Section 4.2 #1)
export async function getMatchmakerRecommendation(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { answers } = req.body || {};
    // answers format: { primaryInterest: string, workStyle: string, careerGoal: string, campusVibe: string }
    const primary = (answers?.primaryInterest || '').toLowerCase();
    const career = (answers?.careerGoal || '').toLowerCase();

    let recommendedDeptCode = 'SWE';
    let recommendedDeptId = 'dept_swe';
    let departmentName = 'Software Engineering (SWE)';
    let rationaleEn = 'You enjoy designing practical applications, coding in teams, and building digital products.';
    let rationaleBn = 'আপনি প্র্যাকটিক্যাল অ্যাপ্লিকেশন ডিজাইন, টিম কোডিং এবং ডিজিটাল প্রোডাক্ট তৈরি পছন্দ করেন।';
    let topClubs = [
      { id: 'club_diusec', name: 'DIUSEC (Software Engineering Club)', gate: 'technical' },
      { id: 'club_cpc', name: 'DIU Computer & Programming Club (CPC)', gate: 'technical' },
    ];

    if (primary.includes('algorithm') || primary.includes('ai') || career.includes('research') || career.includes('cyber')) {
      recommendedDeptCode = 'CSE';
      recommendedDeptId = 'dept_cse';
      departmentName = 'Computer Science & Engineering (CSE)';
      rationaleEn = 'You excel at deep computational thinking, algorithms, competitive programming, and AI research.';
      rationaleBn = 'আপনি ডিপ কম্পিউটেশনাল চিন্তাভাবনা, অ্যালগরিদম, কম্পিটিটিভ প্রোগ্রামিং ও এআই গবেষণায় আগ্রহী।';
      topClubs = [
        { id: 'club_cpc', name: 'DIU Computer & Programming Club (CPC)', gate: 'technical' },
        { id: 'club_cyber', name: 'DIU Cyber Security Club', gate: 'technical' },
      ];
    } else if (primary.includes('business') || primary.includes('finance') || career.includes('startup') || career.includes('market')) {
      recommendedDeptCode = 'BBA';
      recommendedDeptId = 'dept_bba';
      departmentName = 'Business Administration (BBA)';
      rationaleEn = 'You are a natural leader, strategic problem-solver, and interested in startups, finance, or marketing.';
      rationaleBn = 'আপনি স্ট্র্যাটেজিক লিডারশিপ, স্টার্টআপ, ফাইন্যান্স অথবা মার্কেটিংয়ে নেতৃত্ব দিতে পছন্দ করেন।';
      topClubs = [
        { id: 'club_diubec', name: 'DIU Business & Education Club (DIUBEC)', gate: 'non_technical' },
        { id: 'club_entrepreneurship', name: 'DIU Entrepreneurship Club', gate: 'non_technical' },
      ];
    } else if (primary.includes('hardware') || primary.includes('robot') || primary.includes('circuit') || career.includes('energy')) {
      recommendedDeptCode = 'EEE';
      recommendedDeptId = 'dept_eee';
      departmentName = 'Electrical & Electronic Engineering (EEE)';
      rationaleEn = 'You love hands-on circuitry, microcontrollers, robotics, and clean renewable power systems.';
      rationaleBn = 'আপনি সার্কিট, মাইক্রোকন্ট্রোলার, রোবটিক্স এবং রিনিউয়েবল এনার্জি নিয়ে কাজ করতে ভালোবাসেন।';
      topClubs = [
        { id: 'club_ieee', name: 'IEEE DIU Student Branch', gate: 'technical' },
        { id: 'club_robotics', name: 'DIU Robotics Club (DIURC)', gate: 'technical' },
      ];
    } else if (primary.includes('food') || primary.includes('nutrition') || career.includes('health_food') || career.includes('diet')) {
      recommendedDeptCode = 'NFE';
      recommendedDeptId = 'dept_nfe';
      departmentName = 'Nutrition & Food Engineering (NFE)';
      rationaleEn = 'You are fascinated by the science of food quality, clinical dietetics, and organic food processing.';
      rationaleBn = 'আপনি খাদ্য বিজ্ঞান, পুষ্টিমান, স্বাস্থ্য সুরক্ষা এবং অর্গানিক ফুড প্রসেসিংয়ে আগ্রহী।';
      topClubs = [
        { id: 'club_nfe', name: 'DIU NFE Club', gate: 'technical' },
        { id: 'club_health', name: 'DIU Health Club', gate: 'non_technical' },
      ];
    } else if (primary.includes('law') || primary.includes('justice') || career.includes('advocate') || career.includes('court')) {
      recommendedDeptCode = 'LAW';
      recommendedDeptId = 'dept_law';
      departmentName = 'Department of Law (LL.B.)';
      rationaleEn = 'You have strong critical reasoning, persuasive argumentation skills, and passion for justice.';
      rationaleBn = 'আপনার শক্তিশালী যুক্তিবোধ, ওকালতি মনোভাব এবং আইনের শাসনের প্রতি গভীর শ্রদ্ধা রয়েছে।';
      topClubs = [
        { id: 'club_dmcs', name: 'Daffodil Moot Court Society (DMCS)', gate: 'technical' },
        { id: 'club_debating', name: 'DIU Debating Club', gate: 'non_technical' },
      ];
    } else if (primary.includes('medicine') || primary.includes('pharma') || career.includes('drug') || career.includes('clinical')) {
      recommendedDeptCode = 'PHARM';
      recommendedDeptId = 'dept_pharm';
      departmentName = 'Department of Pharmacy (B.Pharm.)';
      rationaleEn = 'You have dedication to medicinal chemistry, drug discovery, pharmacology, and patient healthcare.';
      rationaleBn = 'আপনি ঔষুধ রসায়ন, ফার্মাকোলজি, ক্লিনিক্যাল কেয়ার এবং স্বাস্থ্য বিজ্ঞানে আগ্রহী।';
      topClubs = [
        { id: 'club_pharma', name: 'DIU Pharma Society', gate: 'technical' },
        { id: 'club_blood', name: 'DIU Blood Donors Club', gate: 'non_technical' },
      ];
    }

    res.status(200).json({
      recommendedDeptCode,
      recommendedDeptId,
      departmentName,
      rationaleEn,
      rationaleBn,
      topClubs,
      primaryRecommendation: {
        departmentId: recommendedDeptId,
        code: recommendedDeptCode,
        name: departmentName,
        rationaleEn,
      },
      alternativeDepartments: ['dept_cse', 'dept_eee', 'dept_bba'].filter((d) => d !== recommendedDeptId),
      fastTrackDurationSeconds: 15,
    });
  } catch (err: any) {
    console.error('[getMatchmakerRecommendation] Error:', err);
    res.status(500).json({ error: 'Internal server error computing matchmaker recommendations' });
  }
}
