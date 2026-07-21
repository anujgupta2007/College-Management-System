import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Otp from "@/models/Otp";
import { sendOtpEmail } from "@/lib/mailer";
import { validateEmailFormat } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();

    if (!validateEmailFormat(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address (e.g. user@example.com)" },
        { status: 400 }
      );
    }

    await connectDB();

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "An account with this email already exists" },
        { status: 400 }
      );
    }

    // 2. Generate random 6-digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // 3. Delete any previous OTP for this email
    await Otp.deleteMany({ email: cleanEmail });

    // 4. Save new OTP to database
    await Otp.create({
      email: cleanEmail,
      otp: generatedOtp,
    });

    // 5. Send OTP via Email using Nodemailer
    await sendOtpEmail(cleanEmail, generatedOtp);

    return NextResponse.json(
      { success: true, message: "OTP sent successfully to your email" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error sending OTP:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to send OTP email" },
      { status: 500 }
    );
  }
}
