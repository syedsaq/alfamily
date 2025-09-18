import { NextResponse } from "next/server";
import {dbConnect} from "@/src/lib/mongodb";
import Otp from "@/src/models/Otp";
import { sendOtpEmail } from "@/lib/utils/email";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 5 * 60 * 1000); // 5 mins

    // update existing OTP or create new
    await Otp.findOneAndUpdate(
      { email },
      { otp, expiry },
      { upsert: true, new: true }
    );

    await sendOtpEmail(email, otp);

    return NextResponse.json({ message: "OTP resent successfully" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
