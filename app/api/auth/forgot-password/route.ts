import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { sendResetPasswordEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email address is required" },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();

    await connectDB();

    // 1. Check if user exists
    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return NextResponse.json(
        { success: false, message: "No account found with this email address" },
        { status: 404 }
      );
    }

    // 2. Generate short-lived reset token (15 mins)
    const jwtSecret = process.env.JWT_SECRET || "fallback_secret_key";
    const resetToken = jwt.sign(
      { userId: user._id, email: user.email },
      jwtSecret,
      { expiresIn: "15m" }
    );

    // 3. Construct Reset Link
    const host = req.headers.get("host") || "localhost:3000";
    const protocol = req.headers.get("x-forwarded-proto") || "http";
    const resetLink = `${protocol}://${host}/reset-password?token=${resetToken}`;

    // 4. Send email
    await sendResetPasswordEmail(cleanEmail, resetLink);

    return NextResponse.json(
      { success: true, message: "Password reset link has been sent to your email!" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Forgot Password Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to send reset link" },
      { status: 500 }
    );
  }
}
