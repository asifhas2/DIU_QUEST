import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLog extends Document {
  campusId?: string;
  actorId: string;
  action: string;
  targetType: string;
  targetId: string;
  diffSummary?: string;
  createdAt: Date;
}

const AuditLogSchema: Schema = new Schema(
  {
    campusId: { type: String, index: true },
    actorId: { type: String, required: true, index: true },
    action: { type: String, required: true },
    targetType: { type: String, required: true },
    targetId: { type: String, required: true },
    diffSummary: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const AuditLog = mongoose.model<IAuditLog>('AuditLog', AuditLogSchema, 'auditLogs');
