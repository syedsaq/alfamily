// src/models/Otp.ts
import mongoose, { Schema } from 'mongoose';


export interface IOtpDoc {
userId: mongoose.Types.ObjectId;
otpHash: string;
attempts: number;
expiresAt: Date;
createdAt?: Date;
}


const OtpSchema = new Schema<IOtpDoc>({
userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
otpHash: { type: String, required: true },
attempts: { type: Number, default: 0 },
expiresAt: { type: Date, required: true },
createdAt: { type: Date, default: () => new Date() }
});


export default (mongoose.models.Otp as mongoose.Model<IOtpDoc>) || mongoose.model<IOtpDoc>('Otp', OtpSchema);