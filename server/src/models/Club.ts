import mongoose, { Schema, Document } from 'mongoose';

export interface IClubSubWing {
  id: string;
  name: string;
  focus: string;
}

export interface IClubIntroCard {
  headingEn: string;
  headingBn: string;
  bodyEn: string;
  bodyBn: string;
}

export interface IClubMiniQuest {
  promptEn: string;
  promptBn: string;
  options: Array<{ id: string; textEn: string; textBn: string }>;
  correctOptionId: string;
  explanationEn: string;
  explanationBn: string;
}

export interface IClub extends Document {
  _id: any;
  name: string;
  nameBn: string;
  gate: 'technical' | 'non_technical';
  category: string;
  departmentCodes: string[];
  subWings: IClubSubWing[];
  introCards: IClubIntroCard[];
  miniQuest: IClubMiniQuest;
  stickerIcon: string;
  sourceUrl: string;
  verificationStatus: 'verified_official' | 'needs_official_verification';
  createdAt: Date;
  updatedAt: Date;
}

const ClubSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    nameBn: { type: String, required: true },
    gate: { type: String, enum: ['technical', 'non_technical'], required: true, index: true },
    category: { type: String, required: true, index: true },
    departmentCodes: [{ type: String }],
    subWings: [
      new Schema(
        {
          id: { type: String, required: true },
          name: { type: String, required: true },
          focus: { type: String, required: true },
        },
        { _id: false }
      ),
    ],
    introCards: [
      new Schema(
        {
          headingEn: { type: String, required: true },
          headingBn: { type: String, required: true },
          bodyEn: { type: String, required: true },
          bodyBn: { type: String, required: true },
        },
        { _id: false }
      ),
    ],
    miniQuest: {
      promptEn: { type: String, required: true },
      promptBn: { type: String, required: true },
      options: [
        new Schema(
          {
            id: { type: String, required: true },
            textEn: { type: String, required: true },
            textBn: { type: String, required: true },
          },
          { _id: false }
        ),
      ],
      correctOptionId: { type: String, required: true },
      explanationEn: { type: String, required: true },
      explanationBn: { type: String, required: true },
    },
    stickerIcon: { type: String, required: true },
    sourceUrl: { type: String, required: true },
    verificationStatus: {
      type: String,
      enum: ['verified_official', 'needs_official_verification'],
      default: 'verified_official',
    },
  },
  { timestamps: true }
);

ClubSchema.index({ gate: 1, category: 1 });

export const Club = mongoose.model<IClub>('Club', ClubSchema, 'clubs');
