import mongoose, { Schema, Document } from 'mongoose';

export interface IPortfolioMilestone {
  year: number;
  milestoneEn: string;
  milestoneBn: string;
}

export interface IBossScenarioOption {
  id: string;
  textEn: string;
  textBn: string;
  isOptimal: boolean;
  feedbackEn: string;
  feedbackBn: string;
}

export interface ICareerTrack extends Document {
  _id: any;
  departmentId: string;
  title: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  requiredSkillIds: string[];
  portfolioMilestones: IPortfolioMilestone[];
  bossScenario: {
    scenarioEn: string;
    scenarioBn: string;
    options: IBossScenarioOption[];
  };
  sourceUrl: string;
  verificationStatus: 'verified_official' | 'needs_official_verification';
  createdAt: Date;
  updatedAt: Date;
}

const CareerTrackSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    departmentId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    titleBn: { type: String, required: true },
    descriptionEn: { type: String, required: true },
    descriptionBn: { type: String, required: true },
    requiredSkillIds: [{ type: String }],
    portfolioMilestones: [
      new Schema(
        {
          year: { type: Number, required: true },
          milestoneEn: { type: String, required: true },
          milestoneBn: { type: String, required: true },
        },
        { _id: false }
      ),
    ],
    bossScenario: {
      scenarioEn: { type: String, required: true },
      scenarioBn: { type: String, required: true },
      options: [
        new Schema(
          {
            id: { type: String, required: true },
            textEn: { type: String, required: true },
            textBn: { type: String, required: true },
            isOptimal: { type: Boolean, required: true },
            feedbackEn: { type: String, required: true },
            feedbackBn: { type: String, required: true },
          },
          { _id: false }
        ),
      ],
    },
    sourceUrl: { type: String, required: true },
    verificationStatus: {
      type: String,
      enum: ['verified_official', 'needs_official_verification'],
      default: 'verified_official',
    },
  },
  { timestamps: true }
);

export const CareerTrack = mongoose.model<ICareerTrack>('CareerTrack', CareerTrackSchema, 'careerTracks');
