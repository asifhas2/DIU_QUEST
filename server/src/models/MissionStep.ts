import mongoose, { Schema, Document } from 'mongoose';

export interface IMissionStep extends Document {
  missionId: string;
  order: number;
  type: 'explore' | 'clue' | 'quiz' | 'puzzle' | 'observe' | 'action';
  promptText: string;
  hints: string[];
  options: string[];
  correctAnswerHash?: string;
  targetLocationId?: string;
  checkpointId?: string;
  required: boolean;
}

const MissionStepSchema: Schema = new Schema(
  {
    _id: { type: String },
    missionId: { type: String, required: true, index: true },
    order: { type: Number, required: true },
    type: {
      type: String,
      enum: ['explore', 'clue', 'quiz', 'puzzle', 'observe', 'action'],
      required: true,
    },
    promptText: { type: String, required: true },
    hints: [{ type: String }],
    options: [{ type: String }],
    correctAnswerHash: { type: String }, // Server-only hashed answer, never leaked in public API
    targetLocationId: { type: String },
    checkpointId: { type: String },
    required: { type: Boolean, default: true },
  },
  { timestamps: true }
);

MissionStepSchema.index({ missionId: 1, order: 1 }, { unique: true });

export const MissionStep = mongoose.model<IMissionStep>('MissionStep', MissionStepSchema, 'missionSteps');
