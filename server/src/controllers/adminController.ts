import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { User } from '../models/User.js';
import { WorldLevel } from '../models/WorldLevel.js';
import { Department } from '../models/Department.js';
import { Club } from '../models/Club.js';
import { SkillNode } from '../models/SkillNode.js';
import { CareerTrack } from '../models/CareerTrack.js';
import { UserProgress } from '../models/UserProgress.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { XpTransaction } from '../models/XpTransaction.js';
import { AuditLog } from '../models/AuditLog.js';

// Helper to record audit log entries
export async function createAuditEntry(
  actorId: string,
  action: string,
  targetType: string,
  targetId: string,
  diffSummary?: string
) {
  try {
    await AuditLog.create({
      actorId,
      action,
      targetType,
      targetId,
      campusId: 'campus_diu_smart_city',
      diffSummary,
      createdAt: new Date(),
    });
  } catch (err) {
    console.warn('[AuditLog] Failed to create entry:', err);
  }
}

// -------------------------------------------------------------
// 1. Overview & Aggregate Analytics
// -------------------------------------------------------------
export async function getAnalytics(_req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const [
      totalPlayers,
      totalCompletions,
      activeAttempts,
      xpAgg,
      popularMissions,
      totalLevels,
      totalDepartments,
      totalClubs,
      totalSkills,
      totalCareers,
    ] = await Promise.all([
      User.countDocuments({ deletedAt: null }),
      UserProgress.countDocuments({ status: 'completed' }),
      UserProgress.countDocuments({ status: { $in: ['available', 'in_progress'] } }),
      XpTransaction.aggregate([
        { $group: { _id: null, totalXp: { $sum: '$amount' } } },
      ]),
      UserProgress.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: '$nodeId', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      WorldLevel.countDocuments(),
      Department.countDocuments(),
      Club.countDocuments(),
      SkillNode.countDocuments(),
      CareerTrack.countDocuments(),
    ]);

    const totalXp = xpAgg[0]?.totalXp || 0;
    const totalAttempts = totalCompletions + activeAttempts;
    const completionRate =
      totalAttempts > 0 ? Math.round((totalCompletions / totalAttempts) * 100) : 100;

    res.json({
      metrics: {
        totalPlayers,
        activeAttempts,
        totalCompletions,
        completionRate,
        totalXp,
        totalLevels,
        activeLocations: totalLevels,
        pendingReports: 0,
        totalDepartments,
        totalClubs,
        totalSkills,
        totalCareers,
      },
      popularMissions,
      verifiedOfficialSource: 'https://daffodilvarsity.edu.bd',
    });
  } catch (err: any) {
    console.error('[getAnalytics Error]', err);
    res.status(500).json({ error: 'Failed to retrieve analytics.' });
  }
}

// -------------------------------------------------------------
// 2. World Level & Sub-Level Management (Levels 0–7 & Satellites)
// -------------------------------------------------------------
export async function getAdminLevels(_req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const levels = await WorldLevel.find().sort({ order: 1 });
    res.json({ count: levels.length, levels });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch world levels' });
  }
}

export async function createAdminLevel(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const data = req.body;
    const newLevel = await WorldLevel.create(data);
    await createAuditEntry(actorId, 'CREATE', 'WorldLevel', newLevel._id, `Created level ${newLevel.titleEn}`);
    res.status(201).json({ message: 'Level created', level: newLevel });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to create level' });
  }
}

export async function updateAdminLevel(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const { id } = req.params;
    const updated = await WorldLevel.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      res.status(404).json({ error: 'Level not found' });
      return;
    }
    await createAuditEntry(actorId, 'UPDATE', 'WorldLevel', id, `Updated level ${updated.titleEn}`);
    res.json({ message: 'Level updated', level: updated });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to update level' });
  }
}

export async function deleteAdminLevel(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const { id } = req.params;
    await WorldLevel.findByIdAndDelete(id);
    await createAuditEntry(actorId, 'DELETE', 'WorldLevel', id, `Deleted level ${id}`);
    res.json({ message: 'Level deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to delete level' });
  }
}

// -------------------------------------------------------------
// 3. Overview Card Official Verification Badge Management
// -------------------------------------------------------------
export async function updateOverviewCardVerification(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const { levelId, cardId } = req.params;
    const { verificationStatus, sourceUrl } = req.body;

    const level = await WorldLevel.findById(levelId);
    if (!level) {
      res.status(404).json({ error: 'Level not found' });
      return;
    }

    if (verificationStatus) {
      level.verificationStatus = verificationStatus;
    }
    if (sourceUrl) {
      level.sourceUrl = sourceUrl;
    }

    await level.save();

    await createAuditEntry(
      actorId,
      'VERIFY_CARD',
      'WorldLevel',
      levelId,
      `Level ${level.titleEn} (Card ${cardId}) verification set to ${verificationStatus || 'updated'}`
    );

    res.json({ success: true, message: 'Overview card verification updated', level });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to update card verification' });
  }
}

// -------------------------------------------------------------
// 4. Department & Club Management (All 7 Starter Departments)
// -------------------------------------------------------------
export async function getAdminDepartments(_req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const departments = await Department.find().sort({ code: 1 });
    res.json({ count: departments.length, departments });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
}

export async function updateAdminDepartment(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const { id } = req.params;
    const updated = await Department.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      res.status(404).json({ error: 'Department not found' });
      return;
    }
    await createAuditEntry(actorId, 'UPDATE', 'Department', id, `Updated department ${updated.name}`);
    res.json({ message: 'Department updated', department: updated });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to update department' });
  }
}

export async function getAdminClubs(_req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const clubs = await Club.find().sort({ name: 1 });
    res.json({ count: clubs.length, clubs });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch clubs' });
  }
}

export async function updateAdminClub(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const { id } = req.params;
    const updated = await Club.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      res.status(404).json({ error: 'Club not found' });
      return;
    }
    await createAuditEntry(actorId, 'UPDATE', 'Club', id, `Updated club ${updated.name}`);
    res.json({ message: 'Club updated', club: updated });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to update club' });
  }
}

// -------------------------------------------------------------
// 5. Skills & Career Tracks Management (56 Skills & 14 Careers)
// -------------------------------------------------------------
export async function getAdminSkills(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { departmentId, year } = req.query;
    const filter: any = {};
    if (departmentId) filter.departmentId = departmentId;
    if (year) filter.year = Number(year);

    const skills = await SkillNode.find(filter).sort({ departmentId: 1, year: 1, branch: 1 });
    res.json({ count: skills.length, skills });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch skills' });
  }
}

export async function updateAdminSkill(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const { id } = req.params;
    const updated = await SkillNode.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      res.status(404).json({ error: 'Skill not found' });
      return;
    }
    await createAuditEntry(actorId, 'UPDATE', 'SkillNode', id, `Updated skill ${updated.titleEn}`);
    res.json({ message: 'Skill updated', skill: updated });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to update skill' });
  }
}

export async function getAdminCareers(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { departmentId } = req.query;
    const filter: any = {};
    if (departmentId) filter.departmentId = departmentId;

    const careers = await CareerTrack.find(filter).sort({ departmentId: 1 });
    res.json({ count: careers.length, careers });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch career tracks' });
  }
}

export async function updateAdminCareer(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const actorId = req.user?.dbUser?._id?.toString() || 'admin_actor';
    const { id } = req.params;
    const updated = await CareerTrack.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      res.status(404).json({ error: 'Career track not found' });
      return;
    }
    await createAuditEntry(actorId, 'UPDATE', 'CareerTrack', id, `Updated career track ${updated.title}`);
    res.json({ message: 'Career track updated', career: updated });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to update career track' });
  }
}

// -------------------------------------------------------------
// 6. Judge Quick-Jump Simulation Action
// -------------------------------------------------------------
export async function executeJudgeQuickJump(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(401).json({ error: 'Unauthorized: User not found' });
      return;
    }

    const { action, targetLevelOrder, entryMode, departmentId, grantXpAmount } = req.body;
    const actorId = user._id.toString();

    let message = 'Judge quick jump action executed';

    switch (action) {
      case 'switch_mode': {
        if (entryMode === 'running_student' || entryMode === 'mode_b_running') {
          user.entryMode = 'running_student';
          user.virtualIdStage = 'smart_cadet';
          if (departmentId) user.selectedDepartmentId = departmentId;
          // Bypass foundational levels 0-2 (nodeIds: lvl_start_gate, lvl_admission, lvl_payment)
          const bypassNodeIds = ['lvl_start_gate', 'lvl_admission', 'lvl_payment'];
          for (const nid of bypassNodeIds) {
            await UserProgress.findOneAndUpdate(
              { userId: user._id.toString(), nodeId: nid },
              { _id: `${user._id}_${nid}`, userId: user._id.toString(), nodeId: nid, status: 'bypassed', completedAt: new Date() },
              { upsert: true }
            );
          }
          message = 'Switched to Running Student Mode (Levels 0–2 auto-bypassed)';
        } else {
          user.entryMode = 'applicant';
          user.virtualIdStage = 'applicant_pass';
          message = 'Switched to Applicant Mode (Freshers Level 0–7 progression)';
        }
        await user.save();
        break;
      }

      case 'jump_level': {
        const order = Number(targetLevelOrder) || 0;
        // Mark all lower levels completed, target active
        const allLevels = await WorldLevel.find().sort({ order: 1 });
        for (const lvl of allLevels) {
          const nid = lvl._id.toString();
          if (lvl.order < order) {
            await UserProgress.findOneAndUpdate(
              { userId: user._id.toString(), nodeId: nid },
              { _id: `${user._id}_${nid}`, userId: user._id.toString(), nodeId: nid, status: 'completed', completedAt: new Date() },
              { upsert: true }
            );
          } else if (lvl.order === order) {
            await UserProgress.findOneAndUpdate(
              { userId: user._id.toString(), nodeId: nid },
              { _id: `${user._id}_${nid}`, userId: user._id.toString(), nodeId: nid, status: 'available' },
              { upsert: true }
            );
          }
        }
        message = `Quick-Jumped to Level ${order}`;
        break;
      }

      case 'unlock_all': {
        const allLevels = await WorldLevel.find();
        for (const lvl of allLevels) {
          const nid = lvl._id.toString();
          await UserProgress.findOneAndUpdate(
            { userId: user._id.toString(), nodeId: nid },
            { _id: `${user._id}_${nid}`, userId: user._id.toString(), nodeId: nid, status: 'available' },
            { upsert: true }
          );
        }
        message = 'Unlocked all levels for free judge exploration';
        break;
      }

      case 'grant_xp': {
        const amount = Number(grantXpAmount) || 500;
        await XpTransaction.create({
          userId: user._id.toString(),
          campusId: 'campus_diu_smart_city',
          sourceType: 'admin_adjustment',
          sourceId: 'judge_grant',
          amount,
          idempotencyKey: `judge_grant_${user._id}_${Date.now()}_${Math.random()}`,
        });

        let stats = await PlayerStats.findOne({ userId: user._id });
        if (!stats) {
          stats = await PlayerStats.create({ userId: user._id, totalXp: amount, level: 2 });
        } else {
          stats.totalXp += amount;
          stats.level = Math.floor(stats.totalXp / 300) + 1;
          await stats.save();
        }
        message = `Granted +${amount} XP to demonstration profile`;
        break;
      }

      case 'reset_progress': {
        await UserProgress.deleteMany({ userId: user._id });
        await PlayerStats.findOneAndUpdate(
          { userId: user._id },
          { totalXp: 100, level: 1, rankTitle: 'Pathfinder', completedMissionCount: 0, discoveredCount: 1 }
        );
        user.entryMode = 'applicant';
        user.virtualIdStage = 'applicant_pass';
        await user.save();
        message = 'Progress reset to fresh student evaluation state';
        break;
      }

      default:
        res.status(400).json({ error: `Unknown action: ${action}` });
        return;
    }

    await createAuditEntry(actorId, 'JUDGE_QUICK_JUMP', 'User', user._id.toString(), message);

    res.json({
      success: true,
      message,
      user: {
        id: user._id,
        entryMode: user.entryMode,
        virtualIdStage: user.virtualIdStage,
        selectedDepartmentId: user.selectedDepartmentId,
      },
    });
  } catch (err: any) {
    console.error('[executeJudgeQuickJump Error]', err);
    res.status(500).json({ error: 'Failed to execute judge quick jump action' });
  }
}

// -------------------------------------------------------------
// 7. User & Role Management (Super Admin only)
// -------------------------------------------------------------
export async function getAdminUsers(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find({ deletedAt: null }).sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments({ deletedAt: null }),
    ]);

    res.json({ users, total, page, totalPages: Math.ceil(total / limit) });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
}

export async function updateUserRole(req: AuthenticatedRequest, res: Response): Promise<void> {
  const actor = req.user!.dbUser!;
  if (actor.role !== 'super_admin') {
    res.status(403).json({ error: 'Super Admin permission required to manage roles.' });
    return;
  }

  const { id } = req.params;
  const { role } = req.body;
  const validRoles = ['student', 'judge', 'admin', 'campus_admin', 'super_admin'];

  if (!role || !validRoles.includes(role)) {
    res.status(400).json({ error: 'Invalid role.' });
    return;
  }

  try {
    const user = await User.findById(id);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const oldRole = user.role;
    user.role = role;
    await user.save();

    await createAuditEntry(actor._id.toString(), 'UPDATE_ROLE', 'User', id, `Role changed from ${oldRole} to ${role}`);
    res.json({ message: 'Role updated successfully', user: { id: user._id, username: user.username, role: user.role } });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update role.' });
  }
}

// -------------------------------------------------------------
// 8. Audit Logs
// -------------------------------------------------------------
export async function getAuditLogs(_req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
    res.json({ count: logs.length, logs });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to retrieve audit logs.' });
  }
}
