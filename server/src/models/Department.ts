import mongoose, { Schema, Document } from 'mongoose';

export interface IDepartmentLab {
  id: string;
  name: string;
  room: string;
  building: string;
  focusEn: string;
  focusBn: string;
  sourceUrl: string;
}

export interface ISeniorWarning {
  year: number;
  warningEn: string;
  warningBn: string;
}

export interface IDepartment extends Document {
  _id: any;
  code: 'SWE' | 'CSE' | 'BBA' | 'EEE' | 'NFE' | 'LAW' | 'PHARM';
  name: string;
  nameBn: string;
  themeColor: string;
  subLevelIds: string[];
  labs: IDepartmentLab[];
  seniorWarnings: ISeniorWarning[];
  sourceUrl: string;
  verificationStatus: 'verified_official' | 'needs_official_verification';
  createdAt: Date;
  updatedAt: Date;
}

const DepartmentLabSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    room: { type: String, required: true },
    building: { type: String, required: true },
    focusEn: { type: String, required: true },
    focusBn: { type: String, required: true },
    sourceUrl: { type: String, required: true },
  },
  { _id: false }
);

const SeniorWarningSchema = new Schema(
  {
    year: { type: Number, required: true },
    warningEn: { type: String, required: true },
    warningBn: { type: String, required: true },
  },
  { _id: false }
);

const DepartmentSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    code: {
      type: String,
      enum: ['SWE', 'CSE', 'BBA', 'EEE', 'NFE', 'LAW', 'PHARM'],
      required: true,
      unique: true,
      index: true,
    },
    name: { type: String, required: true },
    nameBn: { type: String, required: true },
    themeColor: { type: String, required: true },
    subLevelIds: [{ type: String }],
    labs: [DepartmentLabSchema],
    seniorWarnings: [SeniorWarningSchema],
    sourceUrl: { type: String, required: true },
    verificationStatus: {
      type: String,
      enum: ['verified_official', 'needs_official_verification'],
      default: 'verified_official',
    },
  },
  { timestamps: true }
);

export const Department = mongoose.model<IDepartment>('Department', DepartmentSchema, 'departments');
