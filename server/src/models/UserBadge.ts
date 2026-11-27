import mongoose, { Schema, Document } from 'mongoose';

export interface IUserBadge extends Document {
  userId: string;
  badgeId: string;
  awardedAt: Date;
  shareToken: string;
}

const UserBadgeSchema: Schema = new Schema(
  {
    userId: { type: String, required: true },
    badgeId: { type: String, required: true },
    awardedAt: { type: Date, default: Date.now },
    shareToken: { type: String, required: true },
  },
  { timestamps: true }
);

// Mandatory Unique Index (Section 11.2): { userId: 1, badgeId: 1 }
UserBadgeSchema.index({ userId: 1, badgeId: 1 }, { unique: true });

export const UserBadge = mongoose.model<IUserBadge>('UserBadge', UserBadgeSchema, 'userBadges');
