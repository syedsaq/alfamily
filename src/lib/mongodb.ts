import mongoose from 'mongoose';


const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error('MONGODB_URI not set in env');


/**
* Use cached connection in dev to avoid multiple connections during HMR
*/
let cached: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } = (global as any).mongoose || { conn: null, promise: null };


if (!cached.promise) {
const opts = { bufferCommands: false };
cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => mongoose);
}


export async function connectToDB() {
if (cached.conn) return cached.conn;
cached.conn = await cached.promise!;
(global as any).mongoose = cached;
return cached.conn;
}