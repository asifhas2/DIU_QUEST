import { Request, Response } from 'express';
import crypto from 'crypto';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { User, IUser } from '../models/User.js';
import { PlayerStats, IPlayerStats } from '../models/PlayerStats.js';
import { calculateLevelFromXP } from '../constants/index.js';

// ---------------------------------------------------------------------------
// Native Cryptographic Password & Token Helpers (Section 2 Auth)
// ---------------------------------------------------------------------------

export function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}

export function generateCustomToken(userId: string): string {
  const secret = process.env.JWT_SECRET || 'diu_quest_jwt_secret_key_2026';
  const data = `${userId}:${Date.now()}`;
  const sig = crypto.createHmac('sha256', secret).update(data).digest('hex');
  return `diu_token_${Buffer.from(data).toString('base64url')}_${sig}`;
}

export function verifyCustomToken(token: string): string | null {
  try {
    if (!token.startsWith('diu_token_')) return null;
    const parts = token.slice('diu_token_'.length).split('_');
    if (parts.length !== 2) return null;
    const [encodedData, sig] = parts;
    const secret = process.env.JWT_SECRET || 'diu_quest_jwt_secret_key_2026';
    const data = Buffer.from(encodedData, 'base64url').toString('utf8');
    const expectedSig = crypto.createHmac('sha256', secret).update(data).digest('hex');
    if (crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
      const [userId] = data.split(':');
      return userId;
    }
    return null;
  } catch {
    return null;
  }
}

export function serializeUser(user: IUser) {
  return {
    id: user._id.toString(),
    authUid: user.authUid,
    email: user.email,
    username: user.username,
    avatarId: user.avatarId,
    department: user.department,
    batch: user.batch,
    isDiuVerified: user.isDiuVerified,
    role: user.role,
    entryMode: user.entryMode,
    currentYear: user.currentYear,
    selectedDepartmentId: user.selectedDepartmentId,
    selectedCareerTrackId: user.selectedCareerTrackId,
    joinedClubIds: user.joinedClubIds,
    virtualIdStage: user.virtualIdStage,
    stickers: user.stickers,
    bookmarkedCardIds: user.bookmarkedCardIds,
    preferredLang: user.preferredLang,
    privacySettings: user.privacySettings,
    reducedMotion: user.reducedMotion,
    isDemoUser: user.isDemoUser,
  };
}

export function serializeStats(stats: IPlayerStats) {
  const levelInfo = calculateLevelFromXP(stats.totalXp);
  return {
    totalXp: stats.totalXp,
    weeklyXp: stats.weeklyXp,
    level: levelInfo.level,
    rankTitle: levelInfo.rankTitle,
    completedNodeCount: stats.completedNodeCount,
    current3DNodeId: stats.current3DNodeId,
    nextLevelXp: levelInfo.nextLevelXp,
    progressPct: levelInfo.progressPct,
  };
}

// ===========================================================================
// Native User Registration (POST /api/auth/register)
// ===========================================================================
export async function registerUser(req: Request, res: Response): Promise<void> {
  try {
    const {
      email,
      password,
      username,
      department,
      batch,
      entryMode,
      selectedDepartmentId,
    } = req.body || {};

    if (!email || !password || !username) {
      res.status(400).json({ error: 'Email, password, and username are required.' });
      return;
    }

    const emailTrimmed = String(email).trim().toLowerCase();
    const usernameTrimmed = String(username).trim();

    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      return;
    }

    if (usernameTrimmed.length < 3) {
      res.status(400).json({ error: 'Username must be at least 3 characters long.' });
      return;
    }

    // Check existing email
    const existingEmail = await User.findOne({ email: emailTrimmed, deletedAt: null });
    if (existingEmail) {
      res.status(409).json({ error: 'An account with this email address already exists. Please login instead.' });
      return;
    }

    // Check existing username
    const existingUsername = await User.findOne({ username: usernameTrimmed, deletedAt: null });
    if (existingUsername) {
      res.status(409).json({ error: 'Username is already taken. Please choose another username.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(password, salt);
    const authUid = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const isDiuEmail = emailTrimmed.endsWith('@diu.edu.bd');

    const newUser = new User({
      authUid,
      email: emailTrimmed,
      passwordHash,
      salt,
      isDiuVerified: isDiuEmail,
      username: usernameTrimmed,
      avatarId: usernameTrimmed.slice(0, 2).toUpperCase(),
      department: department || 'Computer Science & Engineering',
      batch: batch || '62nd Batch',
      role: 'student',
      entryMode: entryMode || 'applicant',
      currentYear: 1,
      selectedDepartmentId: selectedDepartmentId || 'dept_swe',
      selectedCareerTrackId: '',
      joinedClubIds: [],
      virtualIdStage: 'applicant_pass',
      stickers: [],
      bookmarkedCardIds: [],
      preferredLang: 'en',
      privacySettings: {
        showOnLeaderboard: true,
        useAliasOnLeaderboard: false,
      },
      reducedMotion: false,
      isDemoUser: false,
    });

    await newUser.save();

    // Create corresponding persistent PlayerStats
    const stats = new PlayerStats({
      userId: newUser._id.toString(),
      totalXp: 100, // Welcome signup starter XP bonus
      weeklyXp: 100,
      level: 1,
      rankTitle: 'Pathfinder',
      completedNodeCount: 0,
      current3DNodeId: 'lvl_00_start_gate',
      lastXpAt: new Date(),
    });
    await stats.save();

    const token = generateCustomToken(newUser._id.toString());

    res.status(201).json({
      message: 'Account created successfully! Welcome to DIU Quest.',
      token,
      user: serializeUser(newUser),
      stats: serializeStats(stats),
    });
  } catch (err: any) {
    console.error('[registerUser] Error:', err);
    res.status(500).json({ error: 'Internal server error registering account' });
  }
}

// ===========================================================================
// Native User Login (POST /api/auth/login)
// ===========================================================================
export async function loginUser(req: Request, res: Response): Promise<void> {
  try {
    const { identifier, email, username, password } = req.body || {};
    const loginId = String(identifier || email || username || '').trim();

    if (!loginId || !password) {
      res.status(400).json({ error: 'Email or username and password are required.' });
      return;
    }

    // Search user by email or username
    const user = await User.findOne({
      $or: [
        { email: loginId.toLowerCase() },
        { username: loginId },
      ],
      deletedAt: null,
    });

    if (!user) {
      res.status(401).json({ error: 'Invalid credentials. No registered user found.' });
      return;
    }

    if (!user.passwordHash || !user.salt) {
      res.status(401).json({ error: 'This account was created via social/demo login. Please sign in accordingly.' });
      return;
    }

    const calculatedHash = hashPassword(password, user.salt);
    if (calculatedHash !== user.passwordHash) {
      res.status(401).json({ error: 'Invalid password. Please double-check your credentials.' });
      return;
    }

    let stats = await PlayerStats.findOne({ userId: user._id.toString() });
    if (!stats) {
      stats = new PlayerStats({
        userId: user._id.toString(),
        totalXp: 0,
        weeklyXp: 0,
        level: 1,
        rankTitle: 'Pathfinder',
        completedNodeCount: 0,
        current3DNodeId: 'lvl_00_start_gate',
        lastXpAt: new Date(),
      });
      await stats.save();
    }

    const token = generateCustomToken(user._id.toString());

    res.status(200).json({
      message: 'Logged in successfully! Welcome back.',
      token,
      user: serializeUser(user),
      stats: serializeStats(stats),
    });
  } catch (err: any) {
    console.error('[loginUser] Error:', err);
    res.status(500).json({ error: 'Internal server error logging in' });
  }
}

// POST /api/auth/sync
export async function syncAuthUser(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { uid, email } = req.user!;
    const {
      username,
      department,
      batch,
      avatarId,
      entryMode,
      currentYear,
      selectedDepartmentId,
      preferredLang,
    } = req.body || {};

    const isDiuEmail = email.toLowerCase().endsWith('@diu.edu.bd');
    let user = await User.findOne({ authUid: uid });

    if (!user) {
      let finalUsername = username || email.split('@')[0] || `Explorer_${uid.slice(0, 5)}`;
      const existingUser = await User.findOne({ username: finalUsername });
      if (existingUser) {
        finalUsername = `${finalUsername}_${Math.floor(100 + Math.random() * 900)}`;
      }

      user = new User({
        authUid: uid,
        email,
        isDiuVerified: isDiuEmail,
        username: finalUsername,
        avatarId: avatarId || finalUsername.slice(0, 2).toUpperCase(),
        department: department || 'Computer Science & Engineering',
        batch: batch || '62nd Batch',
        role: 'student',
        entryMode: entryMode || 'applicant',
        currentYear: currentYear || 1,
        selectedDepartmentId: selectedDepartmentId || 'dept_swe',
        selectedCareerTrackId: '',
        joinedClubIds: [],
        virtualIdStage: 'applicant_pass',
        stickers: [],
        bookmarkedCardIds: [],
        preferredLang: preferredLang || 'en',
        privacySettings: {
          showOnLeaderboard: true,
          useAliasOnLeaderboard: false,
        },
        reducedMotion: false,
        isDemoUser: false,
      });

      await user.save();
    } else {
      if (isDiuEmail && !user.isDiuVerified) user.isDiuVerified = true;
      if (department) user.department = department;
      if (batch) user.batch = batch;
      if (avatarId) user.avatarId = avatarId;
      if (entryMode) user.entryMode = entryMode;
      if (currentYear) user.currentYear = currentYear;
      if (selectedDepartmentId) user.selectedDepartmentId = selectedDepartmentId;
      if (preferredLang) user.preferredLang = preferredLang;
      await user.save();
    }

    let stats = await PlayerStats.findOne({ userId: user._id.toString() });
    if (!stats) {
      stats = new PlayerStats({
        userId: user._id.toString(),
        totalXp: 0,
        weeklyXp: 0,
        level: 1,
        rankTitle: 'Newcomer',
        completedNodeCount: 0,
        current3DNodeId: 'lvl_00_start_gate',
        lastXpAt: new Date(),
      });
      await stats.save();
    }

    res.status(200).json({
      message: 'User synced successfully',
      user: {
        id: user._id.toString(),
        authUid: user.authUid,
        email: user.email,
        username: user.username,
        avatarId: user.avatarId,
        department: user.department,
        batch: user.batch,
        isDiuVerified: user.isDiuVerified,
        role: user.role,
        entryMode: user.entryMode,
        currentYear: user.currentYear,
        selectedDepartmentId: user.selectedDepartmentId,
        selectedCareerTrackId: user.selectedCareerTrackId,
        joinedClubIds: user.joinedClubIds,
        virtualIdStage: user.virtualIdStage,
        stickers: user.stickers,
        bookmarkedCardIds: user.bookmarkedCardIds,
        preferredLang: user.preferredLang,
        privacySettings: user.privacySettings,
        reducedMotion: user.reducedMotion,
        isDemoUser: user.isDemoUser,
      },
      stats: {
        totalXp: stats.totalXp,
        weeklyXp: stats.weeklyXp,
        level: stats.level,
        rankTitle: stats.rankTitle,
        completedNodeCount: stats.completedNodeCount,
        current3DNodeId: stats.current3DNodeId,
      },
    });
  } catch (err: any) {
    console.error('[syncAuthUser] Error:', err);
    res.status(500).json({ error: 'Internal server error syncing user' });
  }
}

// GET /api/me
export async function getMyProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(404).json({ error: 'User profile not found' });
      return;
    }

    const stats = await PlayerStats.findOne({ userId: user._id.toString() });
    const levelInfo = calculateLevelFromXP(stats?.totalXp || 0);

    res.status(200).json({
      user: {
        id: user._id.toString(),
        authUid: user.authUid,
        email: user.email,
        username: user.username,
        avatarId: user.avatarId,
        department: user.department,
        batch: user.batch,
        isDiuVerified: user.isDiuVerified,
        role: user.role,
        entryMode: user.entryMode,
        currentYear: user.currentYear,
        selectedDepartmentId: user.selectedDepartmentId,
        selectedCareerTrackId: user.selectedCareerTrackId,
        joinedClubIds: user.joinedClubIds,
        virtualIdStage: user.virtualIdStage,
        stickers: user.stickers,
        bookmarkedCardIds: user.bookmarkedCardIds,
        preferredLang: user.preferredLang,
        privacySettings: user.privacySettings,
        reducedMotion: user.reducedMotion,
        isDemoUser: user.isDemoUser,
      },
      stats: {
        totalXp: stats?.totalXp || 0,
        weeklyXp: stats?.weeklyXp || 0,
        level: levelInfo.level,
        rankTitle: levelInfo.rankTitle,
        completedNodeCount: stats?.completedNodeCount || 0,
        current3DNodeId: stats?.current3DNodeId || 'lvl_00_start_gate',
        nextLevelXp: levelInfo.nextLevelXp,
        progressPct: levelInfo.progressPct,
      },
    });
  } catch (err: any) {
    console.error('[getMyProfile] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching profile' });
  }
}

// PATCH /api/me
export async function updateMyProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const {
      username,
      department,
      batch,
      avatarId,
      entryMode,
      currentYear,
      selectedDepartmentId,
      selectedCareerTrackId,
      preferredLang,
      privacySettings,
      reducedMotion,
    } = req.body;

    if (username && username !== user.username) {
      const existing = await User.findOne({ username });
      if (existing) {
        res.status(409).json({ error: 'Username is already taken' });
        return;
      }
      user.username = username;
    }

    if (department !== undefined) user.department = department;
    if (batch !== undefined) user.batch = batch;
    if (avatarId !== undefined) user.avatarId = avatarId;
    if (entryMode !== undefined) user.entryMode = entryMode;
    if (currentYear !== undefined) user.currentYear = currentYear;
    if (selectedDepartmentId !== undefined) user.selectedDepartmentId = selectedDepartmentId;
    if (selectedCareerTrackId !== undefined) user.selectedCareerTrackId = selectedCareerTrackId;
    if (preferredLang !== undefined) user.preferredLang = preferredLang;
    if (privacySettings !== undefined) user.privacySettings = privacySettings;
    if (reducedMotion !== undefined) user.reducedMotion = reducedMotion;

    await user.save();

    res.status(200).json({
      message: 'Profile updated successfully',
      user: {
        id: user._id.toString(),
        username: user.username,
        department: user.department,
        batch: user.batch,
        avatarId: user.avatarId,
        entryMode: user.entryMode,
        currentYear: user.currentYear,
        selectedDepartmentId: user.selectedDepartmentId,
        selectedCareerTrackId: user.selectedCareerTrackId,
        virtualIdStage: user.virtualIdStage,
        stickers: user.stickers,
        bookmarkedCardIds: user.bookmarkedCardIds,
        preferredLang: user.preferredLang,
        privacySettings: user.privacySettings,
        reducedMotion: user.reducedMotion,
      },
    });
  } catch (err: any) {
    console.error('[updateMyProfile] Error:', err);
    res.status(500).json({ error: 'Internal server error updating profile' });
  }
}

// DELETE /api/me (FR-002 Self-Service Account & Data Deletion)
export async function deleteMyAccount(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user!.dbUser;
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const userId = user._id.toString();

    // Soft delete & anonymize user data
    user.deletedAt = new Date();
    user.email = `anonymized_${userId.slice(0, 8)}@deleted.diu.local`;
    user.username = `Anonymous_Explorer_${userId.slice(0, 6)}`;
    user.department = '';
    user.batch = '';
    user.authUid = `deleted_${userId}_${Date.now()}`;
    await user.save();

    res.status(200).json({
      message: 'Account and personal data successfully deleted and anonymized.',
      deletedAt: user.deletedAt,
    });
  } catch (err: any) {
    console.error('[deleteMyAccount] Error:', err);
    res.status(500).json({ error: 'Internal server error deleting account' });
  }
}
