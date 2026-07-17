import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import connectDB from "@/lib/db";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { email, role, verificationValue, newPassword } = body;

    if (!email || !role || !verificationValue || !newPassword) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "No user found with this email address" },
        { status: 404 }
      );
    }

    // Check if role matches
    if (user.role !== role) {
      return NextResponse.json(
        { message: "Role mismatch for the provided email" },
        { status: 400 }
      );
    }

    // Verify identity based on role
    if (role === "student") {
      if (user.studentId !== verificationValue) {
        return NextResponse.json(
          { message: "Verification failed: Student Roll No. does not match" },
          { status: 403 }
        );
      }
    } else if (role === "teacher") {
      if (user.department !== verificationValue) {
        return NextResponse.json(
          { message: "Verification failed: Department name does not match" },
          { status: 403 }
        );
      }
    } else if (role === "admin") {
      const serverSecret = process.env.ADMIN_SIGNUP_SECRET || "cms_admin_2026";
      if (verificationValue !== serverSecret) {
        return NextResponse.json(
          { message: "Verification failed: Invalid Admin Secret Key" },
          { status: 403 }
        );
      }
    }

    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Save user new password
    user.password = hashedPassword;
    await user.save();

    return NextResponse.json(
      { success: true, message: "Password reset successfully" },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
