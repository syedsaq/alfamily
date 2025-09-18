// src/models/User.ts
import mongoose, { Schema } from 'mongoose';


export type VehicleInfo = {
vehicleType?: 'Car' | 'Bike' | 'Van';
make?: string;
model?: string;
registrationNumber?: string;
seatingCapacity?: number;
ac?: boolean;
willingToOffer?: boolean;
};


export interface IUser {
fullName: string;
email: string;
mobile: string;
department?: string;
designation?: string;
passwordHash: string;
cnic?: string;
role: 'RIDER' | 'DRIVER';
vehicle?: VehicleInfo;
isVerified: boolean;
createdAt?: Date;
}


const VehicleSchema = new Schema({
vehicleType: String,
make: String,
model: String,
registrationNumber: String,
seatingCapacity: Number,
ac: Boolean,
willingToOffer: Boolean
});


const UserSchema = new Schema<IUser>({
fullName: { type: String, required: true },
email: { type: String, required: true, unique: true },
mobile: { type: String, required: true },
department: String,
designation: String,
passwordHash: { type: String, required: true },
cnic: String,
role: { type: String, enum: ['RIDER', 'DRIVER'], required: true },
vehicle: VehicleSchema,
isVerified: { type: Boolean, default: false },
createdAt: { type: Date, default: () => new Date() }
});


export default (mongoose.models.User as mongoose.Model<IUser>) || mongoose.model<IUser>('User', UserSchema);