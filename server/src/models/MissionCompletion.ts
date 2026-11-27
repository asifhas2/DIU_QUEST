import mongoose, { Schema, Document } from 'mongoose';

export interface IMissionCompletion extends Document {
  userId: string;
  campusId: string;
  missionId: string;
  cycleKey: string;
  completionKey: string;
  finalXp: number;
  verifiedAt: Date;
  rewardTransactionId: string;
}

const MissionCompletionSchema: Schema = new Schema(
  {
    userId: { type: String, required: true },
    campusId: { type: String, required: true, index: true },
    missionId: { type: String, required: true },
    cycleKey: { type: String, required: true, default: 'once' },
    completionKey: { type: String, required: true },
    finalXp: { type: Number, required: true },
    verifiedAt: { type: Date, default: Date.now },
    rewardTransactionId: { type: String, required: true },
  },
  { timestamps: true }
);

// Mandatory Unique Index (Section 11.2): { userId: 1, missionId: 1, cycleKey: 1 }
MissionCompletionSchema.index(
  { userId: 1, missionId: 1, cycleKey: 1 },
  { unique: true }
);

export const MissionCompletion = mongoose.model<IMissionCompletion>(
  'MissionCompletion',
  MissionCompletionSchema,
  'missionCompletions'
);
