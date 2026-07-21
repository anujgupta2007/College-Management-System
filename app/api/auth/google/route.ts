import { NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const { credential, role } = await req.json();

    if (!credential) {
      return NextResponse.json(
        { success: false, message: "Google credential is required" },
        { status: 400 }
      );
    }

    const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const client = new OAuth2Client(googleClientId);

    // 1. Verify Google Credential Token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: googleClientId,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      return NextResponse.json(
        { success: false, message: "Invalid Google token payload" },
        { status: 400 }
      );
    }

    const { email, name, picture, sub: googleId } = payload;
    const cleanEmail = email.toLowerCase().trim();

    await connectDB();

    // 2. Check if user exists
    let user = await User.findOne({ email: cleanEmail });

    if (!user) {
      // Create new user if registering via Google
      user = await User.create({
        name: name || "Google User",
        email: cleanEmail,
        googleId,
        avatar: picture,
        role: role || "student", // Default role student if not specified
      });
    } else if (!user.googleId) {
      // Link Google ID if user registered manually before
      user.googleId = googleId;
      if (picture && !user.avatar) user.avatar = picture;
      await user.save();
    }

    // 3. Issue JWT Token
    const jwtSecret = process.env.JWT_SECRET || "fallback_secret_key";
    const token = jwt.sign(
      { id: user._id, userId: user._id, email: user.email, role: user.role, name: user.name },
      jwtSecret,
      { expiresIn: "7d" }
    );

    // 4. Set Cookie & Return User Info
    const response = NextResponse.json(
      {
        success: true,
        message: "Google login successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
      },
      { status: 200 }
    );

    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error("Google Auth Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Google Authentication failed" },
      { status: 500 }
    );
  }
}
