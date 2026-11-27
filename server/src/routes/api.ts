import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { authMiddleware, optionalAuthMiddleware, requireAdmin } from '../middleware/auth.js';
import {
  syncAuthUser,
  getMyProfile,
  updateMyProfile,
  deleteMyAccount,
  registerUser,
  loginUser,
} from '../controllers/authController.js';
import {
  setEntryMode,
  getMatchmakerRecommendation,
} from '../controllers/onboardingController.js';
import {
  getWorldLevels,
  getWorldLevelById,
  completeWorldNode,
} from '../controllers/worldController.js';
import {
  getDepartments,
  getClubs,
} from '../controllers/departmentController.js';
import {
  getSkills,
  completeSkillNode,
  getCareerTracks,
  selectCareerTrack,
  getMyActionPlan,
} from '../controllers/skillController.js';
import {
  getBackpackGuides,
  getMySavedNotes,
  toggleCardBookmark,
} from '../controllers/backpackController.js';
import {
  getLeaderboard,
} from '../controllers/leaderboardController.js';
import {
  getAnalytics,
  getAdminLevels,
  createAdminLevel,
  updateAdminLevel,
  deleteAdminLevel,
  updateOverviewCardVerification,
  getAdminDepartments,
  updateAdminDepartment,
  getAdminClubs,
  updateAdminClub,
  getAdminSkills,
  updateAdminSkill,
  getAdminCareers,
  updateAdminCareer,
  executeJudgeQuickJump,
  getAdminUsers,
  updateUserRole,
  getAuditLogs,
} from '../controllers/adminController.js';

export const apiRouter = Router();

// =============================================================
// 1. System Health & Render Uptime
// =============================================================
apiRouter.get('/health', async (_req: Request, res: Response) => {
  const dbState = mongoose.connection.readyState;
  const dbStateMap: Record<number, string> = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const now = new Date();
  const dhakaOffsetMs = 6 * 60 * 60 * 1000;
  const dhakaTime = new Date(now.getTime() + dhakaOffsetMs);

  res.status(200).json({
    status: 'ok',
    service: 'DIU QUEST 3.0 API',
    version: '3.0.0',
    database: {
      status: dbStateMap[dbState] || 'unknown',
      readyState: dbState,
      name: mongoose.connection.name,
    },
    clocks: {
      serverUtc: now.toISOString(),
      asiaDhaka: dhakaTime.toISOString().replace('Z', '+06:00'),
    },
    provenance: 'https://daffodilvarsity.edu.bd',
  });
});

// =============================================================
// 2. Auth, Profile & Dual-Entry Onboarding (Section 8)
// =============================================================
apiRouter.post('/auth/register', registerUser);
apiRouter.post('/auth/login', loginUser);
apiRouter.post('/auth/sync', authMiddleware, syncAuthUser);
apiRouter.get('/me', authMiddleware, getMyProfile);
apiRouter.patch('/me', authMiddleware, updateMyProfile);
apiRouter.delete('/me', authMiddleware, deleteMyAccount);

apiRouter.post('/onboarding/entry-mode', authMiddleware, setEntryMode);
apiRouter.post('/matchmaker/recommend', authMiddleware, getMatchmakerRecommendation);

// =============================================================
// 3. 3D World Levels & Sub-Levels (Levels 0–7)
// =============================================================
apiRouter.get('/world/levels', optionalAuthMiddleware, getWorldLevels);
apiRouter.get('/world/levels/:id', optionalAuthMiddleware, getWorldLevelById);
apiRouter.post('/world/nodes/:id/complete', authMiddleware, completeWorldNode);

// =============================================================
// 4. 7 Starter Departments & 2-Gateway Clubs
// =============================================================
apiRouter.get('/departments', getDepartments);
apiRouter.get('/clubs', getClubs);

// =============================================================
// 5. Year 1–4 Skill Tree & Career Tracks
// =============================================================
apiRouter.get('/skills', optionalAuthMiddleware, getSkills);
apiRouter.post('/skills/:id/complete', authMiddleware, completeSkillNode);
apiRouter.get('/careers', getCareerTracks);
apiRouter.post('/careers/:id/select', authMiddleware, selectCareerTrack);
apiRouter.get('/me/action-plan', authMiddleware, getMyActionPlan);

// =============================================================
// 6. Survival Backpack & Bookmarks
// =============================================================
apiRouter.get('/backpack', getBackpackGuides);
apiRouter.get('/backpack/saved-notes', authMiddleware, getMySavedNotes);
apiRouter.get('/me/bookmarks', authMiddleware, getMySavedNotes);
apiRouter.post('/me/bookmarks', authMiddleware, toggleCardBookmark);

// =============================================================
// 7. Leaderboards (Individual, Department vs Department, Batch)
// =============================================================
apiRouter.get('/leaderboard', getLeaderboard);

// =============================================================
// 8. Streamlined Admin CMS & RBAC Protection (Section 8 & Step 7)
// =============================================================
apiRouter.get('/admin/analytics', authMiddleware, requireAdmin, getAnalytics);
apiRouter.get('/admin/content/levels', authMiddleware, requireAdmin, getAdminLevels);
apiRouter.post('/admin/content/levels', authMiddleware, requireAdmin, createAdminLevel);
apiRouter.put('/admin/content/levels/:id', authMiddleware, requireAdmin, updateAdminLevel);
apiRouter.delete('/admin/content/levels/:id', authMiddleware, requireAdmin, deleteAdminLevel);
apiRouter.put('/admin/content/levels/:levelId/cards/:cardId/verify', authMiddleware, requireAdmin, updateOverviewCardVerification);

// Departments & Clubs CMS
apiRouter.get('/admin/departments', authMiddleware, requireAdmin, getAdminDepartments);
apiRouter.put('/admin/departments/:id', authMiddleware, requireAdmin, updateAdminDepartment);
apiRouter.get('/admin/clubs', authMiddleware, requireAdmin, getAdminClubs);
apiRouter.put('/admin/clubs/:id', authMiddleware, requireAdmin, updateAdminClub);

// Skills & Career Tracks CMS
apiRouter.get('/admin/skills', authMiddleware, requireAdmin, getAdminSkills);
apiRouter.put('/admin/skills/:id', authMiddleware, requireAdmin, updateAdminSkill);
apiRouter.get('/admin/careers', authMiddleware, requireAdmin, getAdminCareers);
apiRouter.put('/admin/careers/:id', authMiddleware, requireAdmin, updateAdminCareer);

// Judge Quick-Jump Simulation Action (Allowed for authenticated evaluation)
apiRouter.post('/admin/judge/quick-jump', authMiddleware, executeJudgeQuickJump);

// User & Role Management & Audit Logs
apiRouter.get('/admin/users', authMiddleware, requireAdmin, getAdminUsers);
apiRouter.put('/admin/users/:id/role', authMiddleware, requireAdmin, updateUserRole);
apiRouter.get('/admin/audit-logs', authMiddleware, requireAdmin, getAuditLogs);
