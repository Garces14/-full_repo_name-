import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  role: string;
  teamId?: mongoose.Types.ObjectId;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, default: 'member' },
  teamId: { type: Schema.Types.ObjectId, ref: 'Team' },
});

export const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);
