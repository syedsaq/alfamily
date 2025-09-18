// app/api/auth/verify-otp/route.ts
import { NextResponse } from 'next/server';
import { connectToDB } from '@/src/lib/mongodb';
import User from '@/src/models/User';
import Otp from '@/src/models/Otp';
import { hashOtp } from '@/src/utils/otp';
import { createToken } from '@/src/lib/jwt';


export async function POST(req: Request) {
try {
const { userId, otp } = await req.json();
if (!userId || !otp) return NextResponse.json({ error: 'Invalid' }, { status: 400 });


await connectToDB();
const otpDoc = await Otp.findOne({ userId });
if (!otpDoc) return NextResponse.json({ error: 'OTP not found' }, { status: 404 });


if (otpDoc.expiresAt < new Date()) return NextResponse.json({ error: 'OTP expired' }, { status: 400 });
if (otpDoc.attempts >= 3) return NextResponse.json({ error: 'Max attempts exceeded' }, { status: 403 });


const hashed = hashOtp(otp);
if (hashed !== otpDoc.otpHash) {
otpDoc.attempts += 1;
await otpDoc.save();
return NextRe