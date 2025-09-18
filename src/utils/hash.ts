// src/utils/hash.ts
import bcrypt from 'bcryptjs';
export async function hashPassword(password: string) { return bcrypt.hash(password, 10); }
export async function comparePassword(password: string, hash: string) { return bcrypt.compare(password, hash); }


// src/utils/otp.ts
import crypto from 'crypto';
export function generateNumericOtp() {
return Math.floor(100000 + Math.random() * 900000).toString();
}
export function hashOtp(otp: string) {
return crypto.createHash('sha256').update(otp).digest('hex');
}


// src/lib/email.ts
import nodemailer from 'nodemailer';


const transporter = nodemailer.createTransport({
host: process.env.SMTP_HOST,
port: Number(process.env.SMTP_PORT || 587),
auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});


export async function sendOtpEmail(to: string, otp: string) {
const html = `<p>Your Alfamily verification code is: <strong>${otp}</strong></p><p>It expires in 10 minutes.</p>`;
await transporter.sendMail({ from: process.env.SMTP_USER, to, subject: 'Alfamily OTP', html });
}