import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Event from "@/app/models/event";
import User from "@/models/User";
import { verifyAuth } from "@/lib/auth";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authResult = await verifyAuth(req);
    if (!authResult.success || !authResult.decoded) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    // Get user details
    const user = await User.findById(authResult.decoded.id);
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    const event = await Event.findById(id);
    if (!event) {
      return NextResponse.json({ success: false, message: "Event not found" }, { status: 404 });
    }

    const userEmail = user.email;
    const isRegistered = event.registeredUsers.includes(userEmail);

    if (isRegistered) {
      // If already registered, unregister (remove)
      event.registeredUsers = event.registeredUsers.filter((email: string) => email !== userEmail);
    } else {
      // If not registered, register (add)
      event.registeredUsers.push(userEmail);
    }

    await event.save();

    return NextResponse.json({ 
      success: true, 
      message: isRegistered ? "Unregistered successfully" : "Registered successfully",
      event 
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
