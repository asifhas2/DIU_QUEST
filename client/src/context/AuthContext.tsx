import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth, googleAuthProvider } from '@/lib/firebase';
import { apiClient } from '@/services/api';
import { UserProfile, PlayerStats } from '@/types';
import { mockUser, mockPlayerStats } from '@/data/mockData';

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  user: UserProfile | null;
  stats: PlayerStats | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, username?: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<UserProfile | null>(mockUser); // default to testable profile
  const [stats, setStats] = useState<PlayerStats | null>(mockPlayerStats);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        try {
          const syncRes = await apiClient.syncUser({
            username: fbUser.displayName || undefined,
          });
          if (syncRes.user) {
            setUser(syncRes.user);
            setStats(syncRes.stats);
          }
        } catch (err) {
          console.warn('[AuthProvider] Sync warning (using offline/demo state):', err);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleAuthProvider);
    if (result.user) {
      const syncRes = await apiClient.syncUser({
        username: result.user.displayName || undefined,
      });
      if (syncRes.user) {
        setUser(syncRes.user);
        setStats(syncRes.stats);
      }
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    const result = await signInWithEmailAndPassword(auth, email, pass);
    if (result.user) {
      const syncRes = await apiClient.syncUser({});
      if (syncRes.user) {
        setUser(syncRes.user);
        setStats(syncRes.stats);
      }
    }
  };

  const signUpWithEmail = async (email: string, pass: string, username?: string) => {
    const result = await createUserWithEmailAndPassword(auth, email, pass);
    if (result.user) {
      const syncRes = await apiClient.syncUser({ username });
      if (syncRes.user) {
        setUser(syncRes.user);
        setStats(syncRes.stats);
      }
    }
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setFirebaseUser(null);
    setUser(mockUser);
    setStats(mockPlayerStats);
  };

  const refreshProfile = async () => {
    if (firebaseUser) {
      try {
        const res = await apiClient.getMe();
        if (res.user) {
          setUser(res.user);
          setStats(res.stats);
        }
      } catch (err) {
        console.error('Failed to refresh profile:', err);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        user,
        stats,
        loading,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
