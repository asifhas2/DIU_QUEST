import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { getFirebaseAuth } from '../config/firebaseAdmin.js';
import { User, IUser } from '../models/User.js';
import { ENV } from '../config/env.js';
import { verifyCustomToken } from '../controllers/authController.js';

export interface AuthenticatedRequest extends Request {
  user?: {
    uid: string;
    email: string;
    dbUser?: IUser;
  };
}

export async function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing or malformed Bearer token.' });
    return;
  }

  const token = authHeader.split('Bearer ')[1].trim();

  // 1. Development / Demo Role Tokens
  if (token.startsWith('demo-token-')) {
    const roleKey = token.replace('demo-token-', '');
    let targetEmail = ENV.DEMO_STUDENT_EMAIL;
    let fallbackRole = 'student';

    if (roleKey === 'superadmin' || roleKey === 'super_admin') {
      targetEmail = ENV.INITIAL_SUPER_ADMIN_EMAIL;
      fallbackRole = 'super_admin';
    } else if (roleKey === 'admin' || roleKey === 'campus_admin') {
      targetEmail = ENV.DEMO_ADMIN_EMAIL;
      fallbackRole = 'campus_admin';
    }

    let dbUser = await User.findOne({ email: targetEmail.toLowerCase(), deletedAt: null });
    if (!dbUser) {
      dbUser = await User.findOne({ authUid: `usr_demo_${roleKey}`, deletedAt: null });
    }

    req.user = {
      uid: dbUser?.authUid || `usr_demo_${roleKey}`,
      email: dbUser?.email || targetEmail,
      dbUser: dbUser || undefined,
    };
    return next();
  }

  // 2. Native Authenticated Session Tokens (diu_token_...)
  if (token.startsWith('diu_token_')) {
    const userId = verifyCustomToken(token);
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized: Invalid or expired session token.' });
      return;
    }

    const query: any = { deletedAt: null };
    if (mongoose.Types.ObjectId.isValid(userId)) {
      query.$or = [{ _id: new mongoose.Types.ObjectId(userId) }, { authUid: userId }];
    } else {
      query.authUid = userId;
    }

    const dbUser = await User.findOne(query);
    if (!dbUser) {
      res.status(401).json({ error: 'Unauthorized: User not found in database.' });
      return;
    }

    req.user = {
      uid: dbUser.authUid,
      email: dbUser.email,
      dbUser,
    };
    return next();
  }

  // 3. Real Firebase ID Token Verification
  try {
    const auth = getFirebaseAuth();
    const decodedToken = await auth.verifyIdToken(token);

    let dbUser = await User.findOne({ authUid: decodedToken.uid, deletedAt: null });

    // Auto-promote initial super admin if email matches
    if (
      decodedToken.email &&
      decodedToken.email.toLowerCase() === ENV.INITIAL_SUPER_ADMIN_EMAIL.toLowerCase()
    ) {
      if (dbUser && dbUser.role !== 'super_admin') {
        dbUser.role = 'super_admin';
        await dbUser.save();
      }
    }

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      dbUser: dbUser || undefined,
    };

    next();
  } catch (err: any) {
    console.error('[AuthMiddleware] Token verification failed:', err.message);
    res.status(401).json({ error: 'Unauthorized: Invalid or expired Firebase token.' });
  }
}

// Optional Auth: populates req.user if valid token provided, but doesn't block unauthenticated requests
export async function optionalAuthMiddleware(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.split('Bearer ')[1].trim();

  if (token.startsWith('demo-token-')) {
    const roleKey = token.replace('demo-token-', '');
    let targetEmail = ENV.DEMO_STUDENT_EMAIL;

    if (roleKey === 'superadmin' || roleKey === 'super_admin') {
      targetEmail = ENV.INITIAL_SUPER_ADMIN_EMAIL;
    } else if (roleKey === 'admin' || roleKey === 'campus_admin') {
      targetEmail = ENV.DEMO_ADMIN_EMAIL;
    }

    const dbUser = await User.findOne({ email: targetEmail.toLowerCase(), deletedAt: null });
    req.user = {
      uid: dbUser?.authUid || `usr_demo_${roleKey}`,
      email: dbUser?.email || targetEmail,
      dbUser: dbUser || undefined,
    };
    return next();
  }

  if (token.startsWith('diu_token_')) {
    try {
      const userId = verifyCustomToken(token);
      if (userId) {
        const query: any = { deletedAt: null };
        if (mongoose.Types.ObjectId.isValid(userId)) {
          query.$or = [{ _id: new mongoose.Types.ObjectId(userId) }, { authUid: userId }];
        } else {
          query.authUid = userId;
        }
        const dbUser = await User.findOne(query);
        if (dbUser) {
          req.user = {
            uid: dbUser.authUid,
            email: dbUser.email,
            dbUser,
          };
        }
      }
    } catch (_e) {
      // Silent fail for optional auth
    }
    return next();
  }

  try {
    const auth = getFirebaseAuth();
    const decodedToken = await auth.verifyIdToken(token);
    const dbUser = await User.findOne({ authUid: decodedToken.uid, deletedAt: null });
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      dbUser: dbUser || undefined,
    };
  } catch (_e) {
    // Silent fail for optional auth
  }
  next();
}

// RBAC Middleware: ensures user has required role
export function requireRole(allowedRoles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !req.user.dbUser) {
      res.status(401).json({ error: 'Unauthorized: User not found in database.' });
      return;
    }

    const userRole = req.user.dbUser.role;
    // Normalize: allow 'admin' to match 'campus_admin'
    const normalizedUserRole = userRole === 'campus_admin' ? 'admin' : userRole;
    const isAllowed =
      allowedRoles.includes(userRole) ||
      allowedRoles.includes(normalizedUserRole) ||
      userRole === 'super_admin';

    if (!isAllowed) {
      res.status(403).json({
        error: `Forbidden: Insufficient privileges. Required one of [${allowedRoles.join(
          ', '
        )}]. Current role: ${userRole}`,
      });
      return;
    }

    next();
  };
}

// Convenience middleware shortcuts
export const requireAdmin = requireRole(['admin', 'campus_admin', 'super_admin']);
export const requireSuperAdmin = requireRole(['super_admin']);
