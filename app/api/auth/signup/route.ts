import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Otp from "@/models/Otp";
import { validateEmailFormat, validatePasswordStrength, validateRollNumber } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, role, studentId, branch, department, designation, otp } = body;

    // 1. Basic validation
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { message: "Name, email, password, and role are required fields" },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();

    if (!validateEmailFormat(cleanEmail)) {
      return NextResponse.json(
        { message: "Please provide a valid email address (e.g. user@example.com)" },
        { status: 400 }
      );
    }

    const passwordError = validatePasswordStrength(password);
    if (passwordError) {
      return NextResponse.json(
        { message: passwordError },
        { status: 400 }
      );
    }

    if (!otp) {
      return NextResponse.json(
        { message: "OTP code is required for email verification" },
        { status: 400 }
      );
    }

    await connectDB();

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return NextResponse.json(
        { message: "User with this email already exists" },
        { status: 400 }
      );
    }

    // 3. Verify OTP from DB
    const storedOtpRecord = await Otp.findOne({ email: cleanEmail });

    if (!storedOtpRecord) {
      return NextResponse.json(
        { message: "OTP has expired or was not requested. Please request a new OTP." },
        { status: 400 }
      );
    }

    if (storedOtpRecord.otp !== otp.trim()) {
      return NextResponse.json(
        { message: "Invalid OTP. Please enter the correct 6-digit code." },
        { status: 400 }
      );
    }

    // 4. Role-specific validation
    if (role === "student") {
      const rollError = validateRollNumber(studentId);
      if (rollError) {
        return NextResponse.json(
          { message: rollError },
          { status: 400 }
        );
      }
      if (!branch) {
        return NextResponse.json(
          { message: "Branch is required for students" },
          { status: 400 }
        );
      }
    }

    if (role === "teacher" && (!department || !designation)) {
      return NextResponse.json(
        { message: "Department and Designation are required for teachers" },
        { status: 400 }
      );
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // 5. Create new user
    const newUser = new User({
      name,
      email: cleanEmail,
      password:hashedPassword,
      role,
      studentId: role === "student" ? studentId : undefined,
      branch: role === "student" ? branch : undefined,
      department: role === "teacher" ? department : undefined,
      designation: role === "teacher" ? designation : undefined,
    });

    await newUser.save();

    // 6. Clean up verified OTP from database
    await Otp.deleteMany({ email: cleanEmail });

    const userToReturn = newUser.toObject();
    delete userToReturn.password;

    return NextResponse.json(
      { message: "User registered successfully", user: userToReturn },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error details:", error);
    return NextResponse.json(
      { message: error.message || "Failed to register user" },
      { status: 500 }
    );
  }
}
