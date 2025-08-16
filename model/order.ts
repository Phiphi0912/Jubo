// src/models/User.ts
import { Document, Schema, model } from 'mongoose';

export interface Order extends Document {
  patientId: string;
  message: string;
  createdByUser: string;
  updatedByUser: string;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<Order>({
  patientId: { type: String, required: true },
  message: { type: String, required: true },
  createdByUser: { type: String, required: true },
  updatedByUser: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Order = model<Order>('Order', orderSchema);
