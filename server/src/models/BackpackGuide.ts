import mongoose, { Schema, Document } from 'mongoose';

export interface IBackpackCard {
  cardId: string;
  headingEn: string;
  headingBn: string;
  bodyEn: string;
  bodyBn: string;
  officialActionUrl?: string;
  tipsEn?: string[];
  tipsBn?: string[];
}

export interface IBackpackGuide extends Document {
  _id: any;
  slug: 'blc' | 'portal' | 'payment' | 'bus' | 'library' | 'cgpa_waiver';
  titleEn: string;
  titleBn: string;
  cards: IBackpackCard[];
  sourceUrl: string;
  verificationStatus: 'verified_official' | 'needs_official_verification';
  createdAt: Date;
  updatedAt: Date;
}

const BackpackGuideSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    slug: {
      type: String,
      enum: ['blc', 'portal', 'payment', 'bus', 'library', 'cgpa_waiver'],
      required: true,
      unique: true,
      index: true,
    },
    titleEn: { type: String, required: true },
    titleBn: { type: String, required: true },
    cards: [
      new Schema(
        {
          cardId: { type: String, required: true },
          headingEn: { type: String, required: true },
          headingBn: { type: String, required: true },
          bodyEn: { type: String, required: true },
          bodyBn: { type: String, required: true },
          officialActionUrl: { type: String },
          tipsEn: [{ type: String }],
          tipsBn: [{ type: String }],
        },
        { _id: false }
      ),
    ],
    sourceUrl: { type: String, required: true },
    verificationStatus: {
      type: String,
      enum: ['verified_official', 'needs_official_verification'],
      default: 'verified_official',
    },
  },
  { timestamps: true }
);

export const BackpackGuide = mongoose.model<IBackpackGuide>('BackpackGuide', BackpackGuideSchema, 'backpackGuides');
