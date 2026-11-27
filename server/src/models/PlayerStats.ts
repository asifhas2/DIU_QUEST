import mongoose, { Schema, Document } from 'mongoose';

export interface IPlayerStats extends Document {
  userId: string;
  totalXp: number;
  weeklyXp: number;
  level: number;
  rankTitle: string;
  completedNodeCount: number;
  current3DNodeId: string;
  lastXpAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const PlayerStatsSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    totalXp: { type: Number, default: 0 },
    weeklyXp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    rankTitle: { type: String, default: 'Newcomer' },
    completedNodeCount: { type: Number, default: 0 },
    current3DNodeId: { type: String, default: 'lvl_00_start_gate' },
    lastXpAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Mandatory Compound Index (Section 7.2): { totalXp: -1, lastXpAt: 1 } for fast deterministic tie-break sorting
PlayerStatsSchema.index({ totalXp: -1, lastXpAt: 1 });

export const PlayerStats = mongoose.model<IPlayerStats>('PlayerStats', PlayerStatsSchema, 'playerStats');
