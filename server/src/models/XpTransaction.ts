import mongoose, { Schema, Document } from 'mongoose';

export interface IXpTransaction extends Document {
  userId: string;
  campusId: string;
  sourceType: 'mission' | 'checkpoint_bonus' | 'badge' | 'admin_adjustment';
  sourceId: string;
  amount: number;
  idempotencyKey: string;
  createdAt: Date;
}

const XpTransactionSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    campusId: { type: String, required: true, index: true },
    sourceType: {
      type: String,
      enum: ['mission', 'checkpoint_bonus', 'badge', 'admin_adjustment'],
      required: true,
    },
    sourceId: { type: String, required: true },
    amount: { type: Number, required: true },
    idempotencyKey: { type: String, required: true, unique: true, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// Mandatory Unique Index (Section 11.2): { idempotencyKey: 1 }
// Defined unique: true on field above

export const XpTransaction = mongoose.model<IXpTransaction>(
  'XpTransaction',
  XpTransactionSchema,
  'xpTransactions'
);
