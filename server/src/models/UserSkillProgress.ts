import mongoose, { Schema, Document } from 'mongoose';

export interface IUserSkillProgress extends Document {
  _id: any;
  userId: string;
  skillNodeId: string;
  status: 'locked' | 'available' | 'completed';
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSkillProgressSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    userId: { type: String, required: true, index: true },
    skillNodeId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ['locked', 'available', 'completed'],
      default: 'available',
      index: true,
    },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

UserSkillProgressSchema.index({ userId: 1, skillNodeId: 1 }, { unique: true });

export const UserSkillProgress = mongoose.model<IUserSkillProgress>(
  'UserSkillProgress',
  UserSkillProgressSchema,
  'userSkillProgress'
);
