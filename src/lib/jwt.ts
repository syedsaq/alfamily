// src/lib/jwt.ts
import { SignJWT, jwtVerify } from 'jose';


const alg = 'HS256';
const secret = process.env.JWT_SECRET;
if (!secret) throw new Error('JWT_SECRET env required');
const encoder = new TextEncoder();
const key = encoder.encode(secret);


export async function createToken(payload: Record<string, any>, expires = '7d') {
return await new SignJWT(payload).setProtectedHeader({ alg }).setIssuedAt().setExpirationTime(expires).sign(key);
}


export async function verifyToken(token: string) {
const { payload } = await jwtVerify(token, key);
return payload;
}