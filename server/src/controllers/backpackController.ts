import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { BackpackGuide } from '../models/BackpackGuide.js';
import { WorldLevel } from '../models/WorldLevel.js';
import { User } from '../models/User.js';

// GET /api/backpack
export async function getBackpackGuides(_req: Request, res: Response): Promise<void> {
  try {
    const guides = await BackpackGuide.find().sort({ slug: 1 });
    res.status(200).json({
      count: guides.length,
      guides,
    });
  } catch (err: any) {
    console.error('[getBackpackGuides] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching backpack guides' });
  }
}

// GET /api/me/bookmarks or /api/backpack/saved-notes
// Resolves all user-bookmarked Overview cards into a clean list for the Saved Notes tab
export async function getMySavedNotes(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(401).json({ error: 'Unauthorized: User not found' });
      return;
    }

    const bookmarkedIds = user.bookmarkedCardIds || [];
    if (bookmarkedIds.length === 0) {
      res.status(200).json({ count: 0, savedNotes: [] });
      return;
    }

    const resolvedNotes: any[] = [];

    // 1. Resolve from WorldLevels (Levels 0–7 and sub-zones)
    const worldLevels = await WorldLevel.find();
    worldLevels.forEach((lvl) => {
      lvl.overviewCards?.forEach((card) => {
        if (bookmarkedIds.includes(card.cardId)) {
          resolvedNotes.push({
            cardId: card.cardId,
            headingEn: card.headingEn,
            headingBn: card.headingBn,
            bodyEn: card.bodyEn,
            bodyBn: card.bodyBn,
            seniorTipEn: card.seniorTipEn,
            seniorTipBn: card.seniorTipBn,
            sourceTitle: lvl.titleEn,
            sourceCategory: lvl.nodeType === 'sub_level' ? 'Campus Sub-Zone' : `Level ${lvl.order}`,
            sourceUrl: lvl.sourceUrl,
          });
        }
      });
    });

    // 2. Resolve from BackpackGuides (BLC, Portal, Payment, Bus, Library, CGPA)
    const backpackGuides = await BackpackGuide.find();
    backpackGuides.forEach((g) => {
      g.cards?.forEach((card) => {
        if (bookmarkedIds.includes(card.cardId)) {
          resolvedNotes.push({
            cardId: card.cardId,
            headingEn: card.headingEn,
            headingBn: card.headingBn,
            bodyEn: card.bodyEn,
            bodyBn: card.bodyBn,
            seniorTipEn: card.tipsEn?.[0],
            seniorTipBn: card.tipsBn?.[0],
            sourceTitle: g.titleEn,
            sourceCategory: 'Survival Guide',
            sourceUrl: card.officialActionUrl || g.sourceUrl,
          });
        }
      });
    });

    res.status(200).json({
      count: resolvedNotes.length,
      savedNotes: resolvedNotes,
    });
  } catch (err: any) {
    console.error('[getMySavedNotes] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching saved notes' });
  }
}

// POST /api/me/bookmarks
// Toggles bookmark state for an Overview/Rule card into Survival Backpack (Section 4.2 #7)
export async function toggleCardBookmark(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(401).json({ error: 'Unauthorized: User not found' });
      return;
    }

    const { cardId } = req.body || {};
    if (!cardId) {
      res.status(400).json({ error: 'cardId is required' });
      return;
    }

    if (!Array.isArray(user.bookmarkedCardIds)) {
      user.bookmarkedCardIds = [];
    }

    const existingIndex = user.bookmarkedCardIds.indexOf(cardId);
    let isBookmarked = false;

    if (existingIndex >= 0) {
      user.bookmarkedCardIds.splice(existingIndex, 1);
      isBookmarked = false;
    } else {
      user.bookmarkedCardIds.push(cardId);
      isBookmarked = true;
    }

    user.markModified('bookmarkedCardIds');
    await user.save();

    res.status(200).json({
      success: true,
      cardId,
      isBookmarked,
      bookmarkedCardIds: user.bookmarkedCardIds,
      message: isBookmarked ? 'Card saved to Survival Backpack!' : 'Card removed from bookmarks.',
    });
  } catch (err: any) {
    console.error('[toggleCardBookmark] Error:', err);
    res.status(500).json({ error: 'Internal server error updating bookmarks' });
  }
}
