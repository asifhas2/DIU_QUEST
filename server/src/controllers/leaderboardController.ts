import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { PlayerStats } from '../models/PlayerStats.js';
import { User } from '../models/User.js';

// GET /api/leaderboard?scope=individual|department|batch&period=all|weekly
export async function getLeaderboard(req: Request, res: Response): Promise<void> {
  try {
    const scope = (req.query.scope as string) || 'individual';
    const period = (req.query.period as string) || 'all';

    if (scope === 'department') {
      // Aggregate 7 Departments
      const users = await User.find({ deletedAt: null }).select('_id department');
      const userDeptMap = new Map<string, string>();
      users.forEach((u) => {
        if (u.department) userDeptMap.set(u._id.toString(), u.department);
      });

      const stats = await PlayerStats.find();
      const deptTotals: Record<string, { department: string; totalXp: number; playerCount: number }> = {};

      const officialDepts = [
        'Software Engineering (SWE)',
        'Computer Science & Engineering (CSE)',
        'Business Administration (BBA)',
        'Electrical & Electronic Engineering (EEE)',
        'Nutrition & Food Engineering (NFE)',
        'Department of Law',
        'Department of Pharmacy',
      ];

      officialDepts.forEach((d) => {
        deptTotals[d] = { department: d, totalXp: 0, playerCount: 0 };
      });

      stats.forEach((s) => {
        const dept = userDeptMap.get(s.userId);
        if (dept) {
          const matched = officialDepts.find((od) => dept.includes(od.split(' ')[0]) || od.includes(dept.split(' ')[0]));
          const targetKey = matched || dept;
          if (!deptTotals[targetKey]) {
            deptTotals[targetKey] = { department: targetKey, totalXp: 0, playerCount: 0 };
          }
          deptTotals[targetKey].totalXp += period === 'weekly' ? s.weeklyXp : s.totalXp;
          deptTotals[targetKey].playerCount += 1;
        }
      });

      const sortedDepts = Object.values(deptTotals)
        .sort((a, b) => b.totalXp - a.totalXp)
        .map((d, index) => ({
          rank: index + 1,
          department: d.department,
          totalXp: d.totalXp,
          playerCount: d.playerCount,
          averageXp: d.playerCount > 0 ? Math.round(d.totalXp / d.playerCount) : 0,
        }));

      res.status(200).json({
        scope: 'department',
        period,
        entries: sortedDepts,
      });
      return;
    }

    if (scope === 'batch') {
      const users = await User.find({ deletedAt: null }).select('_id batch');
      const userBatchMap = new Map<string, string>();
      users.forEach((u) => {
        if (u.batch) userBatchMap.set(u._id.toString(), u.batch);
      });

      const stats = await PlayerStats.find();
      const batchTotals: Record<string, { batch: string; totalXp: number; playerCount: number }> = {};

      stats.forEach((s) => {
        const batch = userBatchMap.get(s.userId) || 'General';
        if (!batchTotals[batch]) {
          batchTotals[batch] = { batch, totalXp: 0, playerCount: 0 };
        }
        batchTotals[batch].totalXp += period === 'weekly' ? s.weeklyXp : s.totalXp;
        batchTotals[batch].playerCount += 1;
      });

      const sortedBatches = Object.values(batchTotals)
        .sort((a, b) => b.totalXp - a.totalXp)
        .map((b, index) => ({
          rank: index + 1,
          batch: b.batch,
          totalXp: b.totalXp,
          playerCount: b.playerCount,
        }));

      res.status(200).json({
        scope: 'batch',
        period,
        entries: sortedBatches,
      });
      return;
    }

    // Individual Leaderboard with Deterministic Tie-Breakers (Section 5.2)
    // Primary: totalXp (desc), Secondary: earliest lastXpAt (asc), Tertiary: completedNodeCount (desc)
    const sortObj: Record<string, 1 | -1> = period === 'weekly'
      ? { weeklyXp: -1, lastXpAt: 1, completedNodeCount: -1 }
      : { totalXp: -1, lastXpAt: 1, completedNodeCount: -1 };
    const allStats = await PlayerStats.find().sort(sortObj).limit(100);

    const userIds = allStats.map((s) => s.userId);
    const queryObjIds = userIds.filter((id) => mongoose.Types.ObjectId.isValid(id)).map((id) => new mongoose.Types.ObjectId(id));
    const users = await User.find({
      $or: [
        { _id: { $in: queryObjIds } },
        { authUid: { $in: userIds } },
      ],
      deletedAt: null,
    }).lean();
    const userMap = new Map<string, any>();
    users.forEach((u: any) => {
      userMap.set(u._id.toString(), u);
      if (u.authUid) userMap.set(u.authUid, u);
    });

    const entries = allStats.map((s, index) => {
      const u = userMap.get(s.userId);
      const isAnonymous = u?.privacySettings?.useAliasOnLeaderboard;
      return {
        rank: index + 1,
        userId: s.userId,
        username: isAnonymous ? `Explorer_${s.userId.slice(-4)}` : (u?.username || 'Explorer'),
        avatarId: u?.avatarId || 'EX',
        department: u?.department || 'DIU Smart City',
        batch: u?.batch || 'Freshers',
        isDiuVerified: u?.isDiuVerified || false,
        virtualIdStage: u?.virtualIdStage || 'active_student',
        level: s.level,
        rankTitle: s.rankTitle,
        totalXp: period === 'weekly' ? s.weeklyXp : s.totalXp,
        completedNodeCount: s.completedNodeCount,
        lastXpAt: s.lastXpAt,
      };
    });

    res.status(200).json({
      scope: 'individual',
      period,
      count: entries.length,
      entries,
    });
  } catch (err: any) {
    console.error('[getLeaderboard] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching leaderboard' });
  }
}
