import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { SkillNode } from '../models/SkillNode.js';
import { UserSkillProgress } from '../models/UserSkillProgress.js';
import { CareerTrack } from '../models/CareerTrack.js';
import { Department } from '../models/Department.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { XpTransaction } from '../models/XpTransaction.js';
import { calculateLevelFromXP } from '../constants/index.js';

// GET /api/skills?dept=&year=
export async function getSkills(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { dept, departmentId, year } = req.query;
    const targetDept = (dept as string) || (departmentId as string);
    const userId = req.user?.dbUser?._id.toString();

    const query: any = {};
    if (targetDept) query.departmentId = targetDept;
    if (year) query.year = Number(year);

    const skills = await SkillNode.find(query).sort({ year: 1, branch: 1, order: 1 });

    let progressMap = new Map<string, string>();
    if (userId) {
      const progresses = await UserSkillProgress.find({ userId });
      progresses.forEach((p) => progressMap.set(p.skillNodeId, p.status));
    }

    const sanitizedSkills = skills.map((s) => ({
      id: s._id,
      departmentId: s.departmentId,
      year: s.year,
      branch: s.branch,
      titleEn: s.titleEn,
      titleBn: s.titleBn,
      descriptionEn: s.descriptionEn,
      descriptionBn: s.descriptionBn,
      portfolioGoal: s.portfolioGoal,
      linkedClubName: s.linkedClubName,
      microCheck: s.microCheck,
      xpReward: s.xpReward,
      order: s.order,
      status: progressMap.get(s._id) || 'available',
    }));

    res.status(200).json({
      count: sanitizedSkills.length,
      skills: sanitizedSkills,
    });
  } catch (err: any) {
    console.error('[getSkills] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching skills' });
  }
}

// POST /api/skills/:id/complete
export async function completeSkillNode(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const user = req.user!.dbUser;
    if (!user) {
      res.status(401).json({ error: 'Unauthorized: User not found' });
      return;
    }

    const userId = user._id.toString();
    const skill = await SkillNode.findById(id);
    if (!skill) {
      res.status(404).json({ error: 'Skill node not found' });
      return;
    }

    const idempotencyKey = `${userId}:${id}:skill_v3`;
    const existing = await UserSkillProgress.findOne({ userId, skillNodeId: id });

    let stats = await PlayerStats.findOne({ userId });
    if (!stats) {
      stats = await PlayerStats.create({
        userId,
        totalXp: 0,
        weeklyXp: 0,
        level: 1,
        rankTitle: 'Newcomer',
        completedNodeCount: 0,
        current3DNodeId: 'lvl_05_skill_tree',
      });
    }

    if (existing && existing.status === 'completed') {
      res.status(200).json({
        message: 'Skill already mastered.',
        alreadyCompleted: true,
        skillId: id,
        earnedXp: 0,
        playerStats: { totalXp: stats.totalXp, level: stats.level },
      });
      return;
    }

    const earnedXp = skill.xpReward || 50;
    await XpTransaction.create({
      userId,
      campusId: 'campus_diu_smart_city',
      sourceType: 'mission',
      sourceId: id,
      amount: earnedXp,
      idempotencyKey,
    });

    await UserSkillProgress.findOneAndUpdate(
      { userId, skillNodeId: id },
      {
        _id: `${userId}_${id}`,
        userId,
        skillNodeId: id,
        status: 'completed',
        completedAt: new Date(),
      },
      { upsert: true }
    );

    const prevLevel = stats.level;
    stats.totalXp += earnedXp;
    stats.weeklyXp += earnedXp;
    stats.lastXpAt = new Date();
    const levelInfo = calculateLevelFromXP(stats.totalXp);
    stats.level = levelInfo.level;
    stats.rankTitle = levelInfo.rankTitle;
    await stats.save();

    res.status(200).json({
      success: true,
      message: `Skill ${skill.titleEn} mastered!`,
      skillId: id,
      earnedXp,
      playerStats: {
        totalXp: stats.totalXp,
        level: stats.level,
        rankTitle: stats.rankTitle,
        leveledUp: stats.level > prevLevel,
      },
    });
  } catch (err: any) {
    console.error('[completeSkillNode] Error:', err);
    res.status(500).json({ error: 'Internal server error completing skill node' });
  }
}

// GET /api/careers?dept=&departmentId=
export async function getCareerTracks(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { dept, departmentId } = req.query;
    const targetDept = (dept as string) || (departmentId as string);
    const query: any = {};
    if (targetDept) query.departmentId = targetDept;

    const tracks = await CareerTrack.find(query);
    res.status(200).json({
      count: tracks.length,
      tracks,
    });
  } catch (err: any) {
    console.error('[getCareerTracks] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching career tracks' });
  }
}

// POST /api/careers/:id/select
// Select graduation Career Track and complete the Career Boss Scenario (+200 XP, Career Pathfinder title)
export async function selectCareerTrack(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const user = req.user!.dbUser;
    if (!user) {
      res.status(401).json({ error: 'Unauthorized: User not found' });
      return;
    }

    const userId = user._id.toString();
    const track = await CareerTrack.findById(id);
    if (!track) {
      res.status(404).json({ error: 'Career track not found' });
      return;
    }

    // Update user's chosen career track
    user.selectedCareerTrackId = id;
    if (!user.stickers) user.stickers = [];
    if (!user.stickers.includes('stk_career_compass')) {
      user.stickers.push('stk_career_compass');
    }
    await user.save();

    let stats = await PlayerStats.findOne({ userId });
    if (!stats) {
      stats = await PlayerStats.create({
        userId,
        totalXp: 0,
        weeklyXp: 0,
        level: 1,
        rankTitle: 'Newcomer',
        completedNodeCount: 0,
        current3DNodeId: 'lvl_06_career_roadmap',
      });
    }

    // Award +200 XP with idempotency check
    const idempotencyKey = `${userId}:${id}:career_select_v3`;
    const existingTx = await XpTransaction.findOne({ idempotencyKey });

    let earnedXp = 0;
    if (!existingTx) {
      earnedXp = 200;
      await XpTransaction.create({
        userId,
        campusId: 'campus_diu_smart_city',
        sourceType: 'mission',
        sourceId: id,
        amount: earnedXp,
        idempotencyKey,
      });

      const prevLevel = stats.level;
      stats.totalXp += earnedXp;
      stats.weeklyXp += earnedXp;
      stats.lastXpAt = new Date();
      const levelInfo = calculateLevelFromXP(stats.totalXp);
      stats.level = levelInfo.level;
      stats.rankTitle = 'Career Pathfinder';
      await stats.save();
    }

    res.status(200).json({
      success: true,
      message: `Career Track '${track.title}' selected!`,
      earnedXp,
      trackId: id,
      trackTitle: track.title,
      rankTitle: 'Career Pathfinder',
      playerStats: {
        totalXp: stats.totalXp,
        level: stats.level,
        rankTitle: stats.rankTitle,
      },
    });
  } catch (err: any) {
    console.error('[selectCareerTrack] Error:', err);
    res.status(500).json({ error: 'Internal server error selecting career track' });
  }
}

// GET /api/me/action-plan
// Exportable "My 4-Year DIU Action Plan" Compiler (Section 4.2 #5)
export async function getMyActionPlan(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(401).json({ error: 'Unauthorized: User not found' });
      return;
    }

    const userId = user._id.toString();
    const stats = await PlayerStats.findOne({ userId });

    const department = await Department.findOne({
      $or: [{ _id: user.selectedDepartmentId }, { code: user.department?.split(' ')[0] }],
    }) || await Department.findOne({ code: 'SWE' });

    const allSkills = await SkillNode.find({ departmentId: department?._id }).sort({ year: 1, order: 1 });
    const userSkillProgs = await UserSkillProgress.find({ userId, status: 'completed' });
    const completedSkillSet = new Set(userSkillProgs.map((sp) => sp.skillNodeId));

    const selectedTrack = await CareerTrack.findById(user.selectedCareerTrackId) ||
      await CareerTrack.findOne({ departmentId: department?._id });

    const actionPlan = {
      generatedAt: new Date().toISOString(),
      student: {
        username: user.username,
        email: user.email,
        department: department?.name || user.department,
        batch: user.batch,
        currentYear: user.currentYear,
        virtualIdStage: user.virtualIdStage,
        level: stats?.level || 1,
        totalXp: stats?.totalXp || 0,
        rankTitle: stats?.rankTitle || 'Newcomer',
      },
      departmentDetails: {
        code: department?.code,
        name: department?.name,
        nameBn: department?.nameBn,
        themeColor: department?.themeColor,
        seniorWarnings: department?.seniorWarnings || [],
      },
      skillsBreakdown: {
        totalSkills: allSkills.length,
        masteredCount: completedSkillSet.size,
        years: [1, 2, 3, 4].map((yr) => {
          const yearSkills = allSkills.filter((s) => s.year === yr);
          return {
            year: yr,
            technical: yearSkills
              .filter((s) => s.branch === 'technical')
              .map((s) => ({
                id: s._id,
                title: s.titleEn,
                portfolioGoal: s.portfolioGoal,
                mastered: completedSkillSet.has(s._id),
              })),
            nonTechnical: yearSkills
              .filter((s) => s.branch === 'non_technical')
              .map((s) => ({
                id: s._id,
                title: s.titleEn,
                portfolioGoal: s.portfolioGoal,
                mastered: completedSkillSet.has(s._id),
              })),
          };
        }),
      },
      chosenCareerTrack: selectedTrack ? {
        title: selectedTrack.title,
        titleBn: selectedTrack.titleBn,
        descriptionEn: selectedTrack.descriptionEn,
        milestones: selectedTrack.portfolioMilestones,
      } : null,
      joinedClubs: user.joinedClubIds || [],
      stickers: user.stickers || [],
      verifiedOfficialSource: 'https://daffodilvarsity.edu.bd',
    };

    res.status(200).json({ actionPlan });
  } catch (err: any) {
    console.error('[getMyActionPlan] Error:', err);
    res.status(500).json({ error: 'Internal server error compiling action plan' });
  }
}
