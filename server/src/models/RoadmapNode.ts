import mongoose, { Schema, Document } from 'mongoose';

export interface IRoadmapNode extends Document {
  campusId: string;
  title: string;
  subtitle: string;
  requiredMissionIds: string[];
  prerequisiteNodeIds: string[];
  order: number;
  branchId?: string;
  position3D: [number, number, number];
  milestoneType: 'starter' | 'checkpoint' | 'boss' | 'side' | 'final';
  createdAt: Date;
  updatedAt: Date;
}

const RoadmapNodeSchema: Schema = new Schema(
  {
    _id: { type: String },
    campusId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    requiredMissionIds: [{ type: String }],
    prerequisiteNodeIds: [{ type: String }],
    order: { type: Number, required: true },
    branchId: { type: String, default: 'main' },
    position3D: { type: [Number], required: true },
    milestoneType: {
      type: String,
      enum: ['starter', 'checkpoint', 'boss', 'side', 'final'],
      default: 'checkpoint',
    },
  },
  { timestamps: true }
);

RoadmapNodeSchema.index({ campusId: 1, order: 1 });

export const RoadmapNode = mongoose.model<IRoadmapNode>(
  'RoadmapNode',
  RoadmapNodeSchema,
  'roadmapNodes'
);
