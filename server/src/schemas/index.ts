import { z } from 'zod';

// POST /api/auth/sync schema
export const authSyncSchema = z.object({
  username: z.string().min(2).max(40).optional(),
  department: z.string().max(80).optional(),
  batch: z.string().max(40).optional(),
  primaryCampusId: z.string().optional(),
  avatarId: z.string().max(10).optional(),
});

// PATCH /api/me schema
export const updateProfileSchema = z.object({
  username: z.string().min(2).max(40).optional(),
  department: z.string().max(80).optional(),
  batch: z.string().max(40).optional(),
  avatarId: z.string().max(10).optional(),
  primaryCampusId: z.string().optional(),
  privacySettings: z.object({
    showOnLeaderboard: z.boolean().optional(),
    useAliasOnLeaderboard: z.boolean().optional(),
  }).optional(),
  reducedMotion: z.boolean().optional(),
});
