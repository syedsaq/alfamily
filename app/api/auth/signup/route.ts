// app/api/auth/signup/route.ts
import { NextResponse } from 'next/server';
import { connectToDB } from '@/src/lib/mongodb';
import User from '@/src/models/User';
import Otp from '@/src/models/Otp';
import { hashPassword } from '@/src/utils/hash';
import { generateNumericOtp, hashOtp } from '@/src/utils/otp';
import { sendOtpEmail } from '@/src/lib/email';


export async function POST(req: Request) {
try {
const body = await req.json();
const { fullName, email, mobile, department, designation, password, cnic, role, vehicle } = body;
// minimal server-side validation (expand as needed)
if (!email || !password || !fullName || !mobile || !role) return NextResponse.json({ error: 'Invalid' }, { status: 400 });


await connectToDB();


const existing = await User.findOne({ email });
if (existing && existing.isVerified) return NextResponse.json({ error: 'Email already registered' }, { status: 409 });


const passwordHash = await hashPassword(password);


const user = existing
? await User.findByIdAndUpdate(existing._id, { fullName, mobile, department, designation, passwordHash, cnic, role, vehicle, isVerified: false }, { new: true })
: await User.create({ fullName, email, mobile, department, designation, passwordHash, cnic, role, vehicle, isVerified: false });


// create OTP
const otp = generateNumericOtp();
const otpHash = hashOtp(otp);
const expiresAt = new Date(Date.now() + 10 * 60 * 1000);


await Otp.findOneAndUpdate({ userId: user._id }, { otpHash, attempts: 0, expiresAt }, { upsert: true });


// send email
await sendOtpEmail(email, otp);


return NextResponse.json({ ok: true, userId: user._id });
} catch (err) {
console.error(err);
return NextResponse.json({ error: 'Server error' }, { status: 500 });
}
}