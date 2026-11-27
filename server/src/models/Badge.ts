import mongoose, { Schema, Document } from 'mongoose';

export interface IBadge extends Document {
  campusId: string;
  name: string;
  description: string;
  iconKey: string;
  category: 'story' | 'exploration' | 'achievement' | 'special';
  unlockRule: {
    type: 'mission_completed' | 'all_chapter_completed' | 'discoveries_count' | 'level_reached';
    targetId?: string;
    threshold?: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const BadgeSchema: Schema = new Schema(
  {
    _id: { type: String },
    campusId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    iconKey: { type: String, required: true },
    category: {
      type: String,
      enum: ['story', 'exploration', 'achievement', 'special'],
      default: 'achievement',
    },
    unlockRule: {
      type: {
        type: String,
        enum: ['mission_completed', 'all_chapter_completed', 'discoveries_count', 'level_reached'],
        required: true,
      },
      targetId: { type: String },
      threshold: { type: Number },
    },
  },
  { timestamps: true }
);

export const Badge = mongoose.model<IBadge>('Badge', BadgeSchema, 'badges');
