import mongoose, { Schema, Document } from 'mongoose';

export interface ISkillNode extends Document {
  _id: any;
  departmentId: string;
  year: number;
  branch: 'technical' | 'non_technical';
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  portfolioGoal: string;
  linkedClubName?: string;
  microCheck: {
    prompt: string;
    options: string[];
    correctIndex: number;
  };
  xpReward: number;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const SkillNodeSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    departmentId: { type: String, required: true, index: true },
    year: { type: Number, required: true, min: 1, max: 4, index: true },
    branch: { type: String, enum: ['technical', 'non_technical'], required: true, index: true },
    titleEn: { type: String, required: true },
    titleBn: { type: String, required: true },
    descriptionEn: { type: String, required: true },
    descriptionBn: { type: String, required: true },
    portfolioGoal: { type: String, required: true },
    linkedClubName: { type: String },
    microCheck: {
      prompt: { type: String, required: true },
      options: [{ type: String }],
      correctIndex: { type: Number, required: true },
    },
    xpReward: { type: Number, default: 50 },
    order: { type: Number, default: 1 },
  },
  { timestamps: true }
);

SkillNodeSchema.index({ departmentId: 1, year: 1, branch: 1, order: 1 });

export const SkillNode = mongoose.model<ISkillNode>('SkillNode', SkillNodeSchema, 'skillNodes');
