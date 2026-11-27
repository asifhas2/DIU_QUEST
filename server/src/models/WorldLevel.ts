import mongoose, { Schema, Document } from 'mongoose';

export interface IOverviewCard {
  cardId: string;
  headingEn: string;
  headingBn: string;
  bodyEn: string;
  bodyBn: string;
  seniorTipEn?: string;
  seniorTipBn?: string;
  bookmarkable: boolean;
}

export interface IQuestionOption {
  id: string;
  textEn: string;
  textBn: string;
}

export interface IChallengeQuestion {
  id: string;
  promptEn: string;
  promptBn: string;
  options: IQuestionOption[];
  correctOptionId: string;
  explanationEn: string;
  explanationBn: string;
}

export interface IWorldLevel extends Document {
  _id: any;
  parentLevelId?: string;
  slug: string;
  order: number;
  titleEn: string;
  titleBn: string;
  nodeType: 'sequential' | 'branching_hub' | 'sub_level';
  applicableModes: ('applicant' | 'running_student')[];
  prerequisiteIds: string[];
  overviewCards: IOverviewCard[];
  challengeType: 'doc_pack' | 'sequence' | 'npc_branch' | 'quiz' | 'matchmaker';
  timerSeconds: null;
  questions: IChallengeQuestion[];
  rewardXp: number;
  stickerId?: string;
  idUpgradeStage?: 'applicant_pass' | 'admitted' | 'active_student' | 'department_specialist';
  position3D: [number, number, number];
  sourceUrl: string;
  verificationStatus: 'verified_official' | 'needs_official_verification';
  createdAt: Date;
  updatedAt: Date;
}

const OverviewCardSchema = new Schema(
  {
    cardId: { type: String, required: true },
    headingEn: { type: String, required: true },
    headingBn: { type: String, required: true },
    bodyEn: { type: String, required: true },
    bodyBn: { type: String, required: true },
    seniorTipEn: { type: String },
    seniorTipBn: { type: String },
    bookmarkable: { type: Boolean, default: true },
  },
  { _id: false }
);

const QuestionOptionSchema = new Schema(
  {
    id: { type: String, required: true },
    textEn: { type: String, required: true },
    textBn: { type: String, required: true },
  },
  { _id: false }
);

const ChallengeQuestionSchema = new Schema(
  {
    id: { type: String, required: true },
    promptEn: { type: String, required: true },
    promptBn: { type: String, required: true },
    options: [QuestionOptionSchema],
    correctOptionId: { type: String, required: true },
    explanationEn: { type: String, required: true },
    explanationBn: { type: String, required: true },
  },
  { _id: false }
);

const WorldLevelSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    parentLevelId: { type: String, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    order: { type: Number, required: true, index: true },
    titleEn: { type: String, required: true },
    titleBn: { type: String, required: true },
    nodeType: {
      type: String,
      enum: ['sequential', 'branching_hub', 'sub_level'],
      required: true,
      index: true,
    },
    applicableModes: [{ type: String, enum: ['applicant', 'running_student'] }],
    prerequisiteIds: [{ type: String }],
    overviewCards: [OverviewCardSchema],
    challengeType: {
      type: String,
      enum: ['doc_pack', 'sequence', 'npc_branch', 'quiz', 'matchmaker'],
      default: 'quiz',
    },
    timerSeconds: { type: Number, default: null },
    questions: [ChallengeQuestionSchema],
    rewardXp: { type: Number, required: true, default: 100 },
    stickerId: { type: String },
    idUpgradeStage: {
      type: String,
      enum: ['applicant_pass', 'admitted', 'active_student', 'department_specialist'],
    },
    position3D: { type: [Number], default: [0, 0, 0] },
    sourceUrl: { type: String, required: true, default: 'https://daffodilvarsity.edu.bd' },
    verificationStatus: {
      type: String,
      enum: ['verified_official', 'needs_official_verification'],
      default: 'verified_official',
    },
  },
  { timestamps: true }
);

WorldLevelSchema.index({ parentLevelId: 1, order: 1 });

export const WorldLevel = mongoose.model<IWorldLevel>('WorldLevel', WorldLevelSchema, 'worldLevels');
