import mongoose, { Schema, Document } from 'mongoose';

export interface IUserDiscovery extends Document {
  userId: string;
  campusId: string;
  locationId: string;
  discoveredAt: Date;
  discoveryMethod: 'quest' | 'gps_arrival' | 'qr_scan' | 'demo';
  missionId?: string;
}

const UserDiscoverySchema: Schema = new Schema(
  {
    userId: { type: String, required: true },
    campusId: { type: String, required: true, index: true },
    locationId: { type: String, required: true },
    discoveredAt: { type: Date, default: Date.now },
    discoveryMethod: {
      type: String,
      enum: ['quest', 'gps_arrival', 'qr_scan', 'demo'],
      default: 'quest',
    },
    missionId: { type: String },
  },
  { timestamps: true }
);

// Mandatory Unique Index (Section 11.2): { userId: 1, locationId: 1 }
UserDiscoverySchema.index({ userId: 1, locationId: 1 }, { unique: true });

export const UserDiscovery = mongoose.model<IUserDiscovery>(
  'UserDiscovery',
  UserDiscoverySchema,
  'userDiscoveries'
);
