import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  User,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  ArrowRight,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { apiClient } from '@/services/api';
import { UserProfile, PlayerStats } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserProfile, stats: PlayerStats) => void;
  initialTab?: 'login' | 'register';
}

const DEPARTMENTS = [
  { id: 'dept_swe', name: 'Software Engineering (SWE)' },
  { id: 'dept_cse', name: 'Computer Science & Engineering (CSE)' },
  { id: 'dept_bba', name: 'Business Administration (BBA)' },
  { id: 'dept_eee', name: 'Electrical & Electronic Engineering (EEE)' },
  { id: 'dept_nfe', name: 'Nutrition & Food Engineering (NFE)' },
  { id: 'dept_law', name: 'Department of Law' },
  { id: 'dept_pharmacy', name: 'Department of Pharmacy' },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
  initialTab = 'login',
}) => {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Login Form State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form State
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regDepartment, setRegDepartment] = useState('Computer Science & Engineering (CSE)');
  const [regSelectedDeptId, setRegSelectedDeptId] = useState('dept_cse');
  const [regBatch, setRegBatch] = useState('62nd Batch');
  const [regEntryMode, setRegEntryMode] = useState<'applicant' | 'running_student'>('running_student');

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!loginIdentifier.trim() || !loginPassword) {
      setError('Please provide your email/username and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.login({
        identifier: loginIdentifier.trim(),
        password: loginPassword,
      });

      soundFx.playCelebrate();
      setSuccessMsg(res.message || 'Logged in successfully!');
      setTimeout(() => {
        onAuthSuccess(res.user, res.stats);
        onClose();
      }, 700);
    } catch (err: any) {
      setError(err.message || 'Failed to sign in. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!regUsername.trim()) {
      setError('Username is required.');
      return;
    }
    if (regUsername.trim().length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (!regEmail.trim()) {
      setError('Email is required.');
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.register({
        username: regUsername.trim(),
        email: regEmail.trim(),
        password: regPassword,
        department: regDepartment,
        selectedDepartmentId: regSelectedDeptId,
        batch: regBatch.trim() || '62nd Batch',
        entryMode: regEntryMode,
      });

      soundFx.playCelebrate();
      setSuccessMsg('Account created successfully! +100 XP Starter Bonus awarded.');
      setTimeout(() => {
        onAuthSuccess(res.user, res.stats);
        onClose();
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#0C1524] border-2 border-slateSurface-border rounded-game-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header with Title and Close Button */}
        <div className="px-6 py-4 border-b border-slateSurface-border/80 flex items-center justify-between bg-gradient-to-r from-midnight-900 to-[#101D31]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-questLime/20 border border-questLime/50 flex items-center justify-center text-questLime">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-100 font-manrope">
                {tab === 'login' ? 'Sign In to DIU Quest' : 'Join DIU Quest 3.0'}
              </h2>
              <p className="text-[11px] text-slate-400">
                {tab === 'login'
                  ? 'Access your saved XP, levels, and passport progress'
                  : 'Register your DIU account & claim 100 XP starter bonus'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slateSurface hover:bg-slateSurface-light border border-slateSurface-border flex items-center justify-center text-slate-400 hover:text-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 p-1.5 bg-midnight-950/60 border-b border-slateSurface-border/60">
          <button
            onClick={() => {
              setTab('login');
              setError(null);
            }}
            className={`py-2 text-xs font-bold rounded-game-lg flex items-center justify-center space-x-2 transition-all ${
              tab === 'login'
                ? 'bg-discoveryBlue text-midnight-950 shadow-md font-black'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
          <button
            onClick={() => {
              setTab('register');
              setError(null);
            }}
            className={`py-2 text-xs font-bold rounded-game-lg flex items-center justify-center space-x-2 transition-all ${
              tab === 'register'
                ? 'bg-questLime text-midnight-950 shadow-md font-black'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Create Account</span>
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {/* Alerts */}
          {error && (
            <div className="p-3 rounded-game-lg bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-start space-x-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-game-lg bg-questLime/15 border border-questLime/40 text-questLime text-xs flex items-start space-x-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-questLime flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Email or Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="e.g. tanvir or student@diu.edu.bd"
                    className="w-full pl-9 pr-3 py-2.5 rounded-game-lg bg-slateSurface border border-slateSurface-border text-slate-100 text-xs placeholder:text-slate-500 focus:outline-none focus:border-discoveryBlue transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-9 pr-3 py-2.5 rounded-game-lg bg-slateSurface border border-slateSurface-border text-slate-100 text-xs placeholder:text-slate-500 focus:outline-none focus:border-discoveryBlue transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-game-lg bg-discoveryBlue hover:bg-[#3FA8F5] text-midnight-950 font-black text-xs sm:text-sm tracking-wide shadow-blue-glow flex items-center justify-center space-x-2 transition-transform active:scale-98 disabled:opacity-50"
              >
                {loading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Sign In to DIU Quest</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <span className="text-[11px] text-slate-400">
                  Don't have an account yet?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setTab('register');
                      setError(null);
                    }}
                    className="text-questLime font-bold hover:underline"
                  >
                    Create Account (+100 XP)
                  </button>
                </span>
              </div>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegister} className="space-y-3.5">
              {/* Starter Bonus Callout */}
              <div className="p-2.5 rounded-game-lg bg-questLime/10 border border-questLime/30 flex items-center space-x-2 text-questLime text-[11px] font-bold">
                <Sparkles className="w-4 h-4 flex-shrink-0 animate-pulse" />
                <span>New accounts automatically receive 100 XP Starter Bonus!</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Full Name / Username *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className="w-full pl-9 pr-3 py-2 rounded-game-lg bg-slateSurface border border-slateSurface-border text-slate-100 text-xs placeholder:text-slate-500 focus:outline-none focus:border-questLime transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="e.g. student@diu.edu.bd or personal email"
                    className="w-full pl-9 pr-3 py-2 rounded-game-lg bg-slateSurface border border-slateSurface-border text-slate-100 text-xs placeholder:text-slate-500 focus:outline-none focus:border-questLime transition"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3 text-discoveryBlue" />
                  <span>DIU (@diu.edu.bd) emails automatically receive verified badge.</span>
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Password (min 6 chars) *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create a secure password"
                    className="w-full pl-9 pr-3 py-2 rounded-game-lg bg-slateSurface border border-slateSurface-border text-slate-100 text-xs placeholder:text-slate-500 focus:outline-none focus:border-questLime transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Department
                  </label>
                  <select
                    value={regSelectedDeptId}
                    onChange={(e) => {
                      setRegSelectedDeptId(e.target.value);
                      const d = DEPARTMENTS.find((item) => item.id === e.target.value);
                      if (d) setRegDepartment(d.name);
                    }}
                    className="w-full px-2.5 py-2 rounded-game-lg bg-slateSurface border border-slateSurface-border text-slate-100 text-xs focus:outline-none focus:border-questLime"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id} className="bg-midnight-950 text-slate-100">
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Batch
                  </label>
                  <input
                    type="text"
                    value={regBatch}
                    onChange={(e) => setRegBatch(e.target.value)}
                    placeholder="e.g. 62nd Batch"
                    className="w-full px-2.5 py-2 rounded-game-lg bg-slateSurface border border-slateSurface-border text-slate-100 text-xs placeholder:text-slate-500 focus:outline-none focus:border-questLime"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Onboarding Entry Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegEntryMode('applicant')}
                    className={`p-2.5 rounded-game-lg border text-left transition ${
                      regEntryMode === 'applicant'
                        ? 'border-questLime bg-questLime/10 text-questLime'
                        : 'border-slateSurface-border bg-slateSurface text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-[11px] font-bold">Mode A: New Applicant</div>
                    <div className="text-[10px] text-slate-400">Start from Level 1</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRegEntryMode('running_student')}
                    className={`p-2.5 rounded-game-lg border text-left transition ${
                      regEntryMode === 'running_student'
                        ? 'border-discoveryBlue bg-discoveryBlue/10 text-discoveryBlue'
                        : 'border-slateSurface-border bg-slateSurface text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-[11px] font-bold">Mode B: Running Student</div>
                    <div className="text-[10px] text-slate-400">Bypass to Dept Hub (Lvl 3)</div>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-game-lg bg-questLime hover:bg-questLime-hover text-midnight-950 font-black text-xs sm:text-sm tracking-wide shadow-lime-glow flex items-center justify-center space-x-2 transition-transform active:scale-98 disabled:opacity-50 mt-2"
              >
                {loading ? (
                  <span>Creating Account...</span>
                ) : (
                  <>
                    <GraduationCap className="w-4 h-4" />
                    <span>Create Account & Claim 100 XP</span>
                  </>
                )}
              </button>

              <div className="text-center pt-1">
                <span className="text-[11px] text-slate-400">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setTab('login');
                      setError(null);
                    }}
                    className="text-discoveryBlue font-bold hover:underline"
                  >
                    Sign In
                  </button>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
