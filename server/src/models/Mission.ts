import mongoose, { Schema, Document } from 'mongoose';

export interface IMission extends Document {
  campusId: string;
  title: string;
  shortDesc: string;
  briefing: string;
  category: 'explore' | 'story' | 'quiz' | 'puzzle' | 'observe' | 'action';
  chapter: string;
  locationIds: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  xpReward: number;
  badgeId?: string;
  prerequisites: string[];
  isRepeatable: boolean;
  resetPolicy: 'none' | 'daily_dhaka';
  verificationPolicy: {
    qrMode: 'none' | 'optional_bonus' | 'required';
    gpsRequired: boolean;
    geofenceRadiusM: number;
    qrSoftGpsMaxMeters: number;
    allowAccessibleAlternative: boolean;
  };
  maxAttempts: number;
  cooldownMinutes: number;
  hintPenaltyPct: number;
  activeFrom?: Date;
  activeUntil?: Date;
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

const MissionSchema: Schema = new Schema(
  {
    _id: { type: String },
    campusId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    shortDesc: { type: String, required: true },
    briefing: { type: String, required: true },
    category: {
      type: String,
      enum: ['explore', 'story', 'quiz', 'puzzle', 'observe', 'action'],
      required: true,
      index: true,
    },
    chapter: { type: String, default: 'freshers_survival_pack' },
    locationIds: [{ type: String }],
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
    estimatedMinutes: { type: Number, default: 8 },
    xpReward: { type: Number, required: true },
    badgeId: { type: String },
    prerequisites: [{ type: String }],
    isRepeatable: { type: Boolean, default: false },
    resetPolicy: { type: String, enum: ['none', 'daily_dhaka'], default: 'none' },
    verificationPolicy: {
      qrMode: { type: String, enum: ['none', 'optional_bonus', 'required'], default: 'optional_bonus' },
      gpsRequired: { type: Boolean, default: false },
      geofenceRadiusM: { type: Number, default: 30 },
      qrSoftGpsMaxMeters: { type: Number, default: 50 },
      allowAccessibleAlternative: { type: Boolean, default: true },
    },
    maxAttempts: { type: Number, default: 3 },
    cooldownMinutes: { type: Number, default: 5 },
    hintPenaltyPct: { type: Number, default: 10 },
    activeFrom: { type: Date },
    activeUntil: { type: Date },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published', index: true },
  },
  { timestamps: true }
);

// Mandatory Compound Index (Section 11.2): { campusId: 1, status: 1, category: 1 }
MissionSchema.index({ campusId: 1, status: 1, category: 1 });

export const Mission = mongoose.model<IMission>('Mission', MissionSchema, 'missions');
