import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { WorldLevel } from '../models/WorldLevel.js';
import { UserProgress } from '../models/UserProgress.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { XpTransaction } from '../models/XpTransaction.js';
import { User } from '../models/User.js';
import { calculateLevelFromXP } from '../constants/index.js';

// GET /api/world/levels
export async function getWorldLevels(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.dbUser?._id.toString();
    const levels = await WorldLevel.find().sort({ order: 1 });

    let progressMap = new Map<string, any>();
    if (userId) {
      const progresses = await UserProgress.find({ userId });
      progresses.forEach((p) => progressMap.set(p.nodeId, p));
    }

    const sanitizedLevels = levels.map((lvl) => {
      const userProg = progressMap.get(lvl._id);
      let status: 'locked' | 'available' | 'bypassed' | 'completed' = 'locked';

      if (userProg) {
        status = userProg.status;
      } else if (lvl.order === 0 || lvl.prerequisiteIds.length === 0) {
        status = 'available';
      }

      return {
        id: lvl._id,
        parentLevelId: lvl.parentLevelId,
        slug: lvl.slug,
        order: lvl.order,
        titleEn: lvl.titleEn,
        titleBn: lvl.titleBn,
        nodeType: lvl.nodeType,
        applicableModes: lvl.applicableModes,
        prerequisiteIds: lvl.prerequisiteIds,
        challengeType: lvl.challengeType,
        timerSeconds: null,
        rewardXp: lvl.rewardXp,
        stickerId: lvl.stickerId,
        idUpgradeStage: lvl.idUpgradeStage,
        position3D: lvl.position3D,
        sourceUrl: lvl.sourceUrl,
        verificationStatus: lvl.verificationStatus,
        status,
        overviewCompleted: userProg?.overviewCompleted || false,
        completedAt: userProg?.completedAt,
        overviewCardsCount: lvl.overviewCards?.length || 0,
        questionsCount: lvl.questions?.length || 0,
      };
    });

    res.status(200).json({
      count: sanitizedLevels.length,
      levels: sanitizedLevels,
    });
  } catch (err: any) {
    console.error('[getWorldLevels] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching world levels' });
  }
}

// GET /api/world/levels/:id
export async function getWorldLevelById(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const level = await WorldLevel.findById(id);

    if (!level) {
      res.status(404).json({ error: 'World level node not found' });
      return;
    }

    const userId = req.user?.dbUser?._id.toString();
    let userProg = null;
    if (userId) {
      userProg = await UserProgress.findOne({ userId, nodeId: id });
    }

    res.status(200).json({
      level: {
        id: level._id,
        parentLevelId: level.parentLevelId,
        slug: level.slug,
        order: level.order,
        titleEn: level.titleEn,
        titleBn: level.titleBn,
        nodeType: level.nodeType,
        applicableModes: level.applicableModes,
        prerequisiteIds: level.prerequisiteIds,
        overviewCards: level.overviewCards,
        challengeType: level.challengeType,
        timerSeconds: null,
        questions: level.questions,
        rewardXp: level.rewardXp,
        stickerId: level.stickerId,
        idUpgradeStage: level.idUpgradeStage,
        position3D: level.position3D,
        sourceUrl: level.sourceUrl,
        verificationStatus: level.verificationStatus,
        status: userProg?.status || (level.order === 0 ? 'available' : 'locked'),
        overviewCompleted: userProg?.overviewCompleted || false,
      },
    });
  } catch (err: any) {
    console.error('[getWorldLevelById] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching level details' });
  }
}

// POST /api/world/nodes/:id/complete
// Server-Authoritative, Idempotent completion (Zero Timers, Zero Cooldowns)
export async function completeWorldNode(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const user = req.user!.dbUser;
    if (!user) {
      res.status(401).json({ error: 'Unauthorized: User not found' });
      return;
    }

    const userId = user._id.toString();
    const node = await WorldLevel.findById(id);
    if (!node) {
      res.status(404).json({ error: 'Level node not found' });
      return;
    }

    const idempotencyKey = `${userId}:${id}:v3`;

    // 1. Idempotency Check
    const existingProgress = await UserProgress.findOne({ userId, nodeId: id });
    const existingTx = await XpTransaction.findOne({ idempotencyKey });

    let stats = await PlayerStats.findOne({ userId });
    if (!stats) {
      stats = await PlayerStats.create({
        userId,
        totalXp: 0,
        weeklyXp: 0,
        level: 1,
        rankTitle: 'Newcomer',
        completedNodeCount: 0,
        current3DNodeId: id,
      });
    }

    if ((existingProgress && existingProgress.status === 'completed') || existingTx) {
      const levelInfo = calculateLevelFromXP(stats.totalXp);
      res.status(200).json({
        message: 'Node was already confirmed completed.',
        alreadyCompleted: true,
        nodeId: id,
        earnedXp: 0,
        playerStats: {
          totalXp: stats.totalXp,
          level: levelInfo.level,
          rankTitle: levelInfo.rankTitle,
          leveledUp: false,
        },
        virtualIdStage: user.virtualIdStage,
        stickers: user.stickers,
      });
      return;
    }

    // 2. Commit Append-Only XP Ledger Transaction
    const earnedXp = node.rewardXp || 100;
    await XpTransaction.create({
      userId,
      campusId: 'campus_diu_smart_city',
      sourceType: 'mission',
      sourceId: id,
      amount: earnedXp,
      idempotencyKey,
    });

    // 3. Mark UserProgress as completed
    await UserProgress.findOneAndUpdate(
      { userId, nodeId: id },
      {
        _id: `${userId}_${id}`,
        userId,
        nodeId: id,
        status: 'completed',
        overviewCompleted: true,
        completedAt: new Date(),
      },
      { upsert: true }
    );

    // 4. Update Player Stats & Progression Math: round(100 * L^1.5)
    const prevLevel = stats.level;
    stats.totalXp += earnedXp;
    stats.weeklyXp += earnedXp;
    stats.completedNodeCount += 1;
    stats.current3DNodeId = id;
    stats.lastXpAt = new Date();

    const levelInfo = calculateLevelFromXP(stats.totalXp);
    stats.level = levelInfo.level;
    stats.rankTitle = levelInfo.rankTitle;
    await stats.save();

    // 5. Update Virtual ID Stage & Stickers if applicable
    let upgradedVirtualIdStage = user.virtualIdStage;
    if (node.idUpgradeStage) {
      user.virtualIdStage = node.idUpgradeStage;
      upgradedVirtualIdStage = node.idUpgradeStage;
    }
    if (node.stickerId && !user.stickers.includes(node.stickerId)) {
      user.stickers.push(node.stickerId);
    }
    await user.save();

    // 6. Unlock Next 3D Nodes
    const nextNodes = await WorldLevel.find({ prerequisiteIds: id });
    const newlyUnlockedIds: string[] = [];
    for (const nextNode of nextNodes) {
      const existing = await UserProgress.findOne({ userId, nodeId: nextNode._id });
      if (!existing || existing.status === 'locked') {
        await UserProgress.findOneAndUpdate(
          { userId, nodeId: nextNode._id },
          {
            _id: `${userId}_${nextNode._id}`,
            userId,
            nodeId: nextNode._id,
            status: 'available',
          },
          { upsert: true }
        );
        newlyUnlockedIds.push(nextNode._id);
      }
    }

    res.status(200).json({
      success: true,
      message: `Node ${node.titleEn} completed successfully!`,
      nodeId: id,
      earnedXp,
      playerStats: {
        totalXp: stats.totalXp,
        level: stats.level,
        rankTitle: stats.rankTitle,
        leveledUp: stats.level > prevLevel,
        completedNodeCount: stats.completedNodeCount,
      },
      virtualIdStage: upgradedVirtualIdStage,
      stickerUnlocked: node.stickerId || null,
      stickers: user.stickers,
      newlyUnlockedIds,
    });
  } catch (err: any) {
    console.error('[completeWorldNode] Error:', err);
    res.status(500).json({ error: 'Internal server error completing level node' });
  }
}
