import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IActivity extends Document {
  title: string;
  type: string;
  duration: number;
  points: number;
  userId?: mongoose.Types.ObjectId;
}

const activitySchema = new Schema<IActivity>({
  title: { type: String, required: true },
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  points: { type: Number, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export const Activity: Model<IActivity> = mongoose.model<IActivity>('Activity', activitySchema);

export const sampleActivities = [
  { id: '1', student: 'Ava', type: 'Run', minutes: 30, points: 120 },
  { id: '2', student: 'Ben', type: 'Strength', minutes: 45, points: 140 },
  { id: '3', student: 'Mina', type: 'Walk', minutes: 20, points: 80 },
];
