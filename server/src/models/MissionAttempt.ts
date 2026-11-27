import mongoose, { Schema, Document } from 'mongoose';

export interface IMissionAttempt extends Document {
  userId: string;
  campusId: string;
  missionId: string;
  status: 'active' | 'paused' | 'abandoned' | 'completed';
  stepProgress: Array<{
    stepId: string;
    completed: boolean;
    completedAt?: Date;
    attemptsCount: number;
    hintUsed: boolean;
  }>;
  wrongAttemptCount: number;
  cooldownUntil?: Date | null;
  hintsUsedCount: number;
  startedAt: Date;
  pausedAt?: Date | null;
  completedAt?: Date | null;
}

const MissionAttemptSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    campusId: { type: String, required: true, index: true },
    missionId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ['active', 'paused', 'abandoned', 'completed'],
      default: 'active',
      index: true,
    },
    stepProgress: [
      {
        stepId: { type: String, required: true },
        completed: { type: Boolean, default: false },
        completedAt: { type: Date },
        attemptsCount: { type: Number, default: 0 },
        hintUsed: { type: Boolean, default: false },
      },
    ],
    wrongAttemptCount: { type: Number, default: 0 },
    cooldownUntil: { type: Date, default: null },
    hintsUsedCount: { type: Number, default: 0 },
    startedAt: { type: Date, default: Date.now },
    pausedAt: { type: Date, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

MissionAttemptSchema.index({ userId: 1, status: 1 });

export const MissionAttempt = mongoose.model<IMissionAttempt>(
  'MissionAttempt',
  MissionAttemptSchema,
  'missionAttempts'
);
