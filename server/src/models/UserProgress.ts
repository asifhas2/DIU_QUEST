import mongoose, { Schema, Document } from 'mongoose';

export interface IUserProgress extends Document {
  _id: any;
  userId: string;
  nodeId: string;
  status: 'locked' | 'available' | 'bypassed' | 'completed';
  overviewCompleted: boolean;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserProgressSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    userId: { type: String, required: true, index: true },
    nodeId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ['locked', 'available', 'bypassed', 'completed'],
      default: 'locked',
      index: true,
    },
    overviewCompleted: { type: Boolean, default: false },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

// Mandatory Unique Compound Index (Section 7.2)
UserProgressSchema.index({ userId: 1, nodeId: 1 }, { unique: true });

export const UserProgress = mongoose.model<IUserProgress>('UserProgress', UserProgressSchema, 'userProgress');
