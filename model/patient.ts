// src/models/User.ts
import { Document, Schema, model } from 'mongoose';

export interface Patient extends Document {
  id: string;
  name: string;
  createdByUser: string;
  updatedByUser: string;
  createdAt: Date;
  updatedAt: Date;
}

const patientSchema = new Schema<Patient>({
  id: { type: String, required: true },
  name: { type: String, required: true },
  createdByUser: { type: String, required: true },
  updatedByUser: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Patient = model<Patient>('Patient', patientSchema);
