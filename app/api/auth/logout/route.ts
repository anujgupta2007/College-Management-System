import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete("token"); // Delete the cookie containing the JWT token
  return NextResponse.json({ success: true, message: "Logged out successfully" });
}
