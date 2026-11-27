import mongoose, { Schema, Document } from 'mongoose';

export type UserRole = 'student' | 'judge' | 'admin' | 'campus_admin' | 'super_admin';
export type EntryMode = 'applicant' | 'running_student';
export type VirtualIdStage =
  | 'applicant_pass'
  | 'applicant_rookie'
  | 'smart_cadet'
  | 'admitted'
  | 'active_student'
  | 'dept_voyager'
  | 'department_specialist'
  | 'campus_legend';

export interface IUser extends Document {
  authUid: string;
  email: string;
  passwordHash?: string;
  salt?: string;
  isDiuVerified: boolean;
  username: string;
  avatarId: string;
  department?: string;
  batch?: string;
  role: UserRole;
  entryMode: EntryMode;
  currentYear: number;
  selectedDepartmentId: string;
  selectedCareerTrackId: string;
  joinedClubIds: string[];
  virtualIdStage: VirtualIdStage;
  stickers: string[];
  bookmarkedCardIds: string[];
  preferredLang: 'en' | 'bn';
  privacySettings: {
    showOnLeaderboard: boolean;
    useAliasOnLeaderboard: boolean;
  };
  reducedMotion: boolean;
  isDemoUser: boolean;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    authUid: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    passwordHash: { type: String, default: null },
    salt: { type: String, default: null },
    isDiuVerified: { type: Boolean, default: false },
    username: { type: String, required: true, unique: true, trim: true, index: true },
    avatarId: { type: String, default: 'EX' },
    department: { type: String, trim: true, default: 'Computer Science & Engineering' },
    batch: { type: String, trim: true, default: '62nd Batch' },
    role: {
      type: String,
      enum: ['student', 'judge', 'admin', 'campus_admin', 'super_admin'],
      default: 'student',
      index: true,
    },
    entryMode: {
      type: String,
      enum: ['applicant', 'running_student', 'mode_a_fresher', 'mode_b_running'],
      default: 'applicant',
    },
    currentYear: { type: Number, default: 1, min: 1, max: 4 },
    selectedDepartmentId: { type: String, default: 'dept_swe' },
    selectedCareerTrackId: { type: String, default: '' },
    joinedClubIds: [{ type: String }],
    virtualIdStage: {
      type: String,
      enum: [
        'applicant_pass',
        'applicant_rookie',
        'smart_cadet',
        'admitted',
        'active_student',
        'dept_voyager',
        'department_specialist',
        'campus_legend',
      ],
      default: 'applicant_pass',
    },
    stickers: [{ type: String }],
    bookmarkedCardIds: [{ type: String }],
    preferredLang: { type: String, enum: ['en', 'bn'], default: 'en' },
    privacySettings: {
      showOnLeaderboard: { type: Boolean, default: true },
      useAliasOnLeaderboard: { type: Boolean, default: false },
    },
    reducedMotion: { type: Boolean, default: false },
    isDemoUser: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema, 'users');
