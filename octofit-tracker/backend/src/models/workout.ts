import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IWorkout extends Document {
  title: string;
  focus: string;
  duration: string;
}

const workoutSchema = new Schema<IWorkout>({
  title: { type: String, required: true },
  focus: { type: String, required: true },
  duration: { type: String, required: true },
}, { timestamps: true });

export const Workout: Model<IWorkout> = mongoose.model<IWorkout>('Workout', workoutSchema);
