import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Event from "@/app/models/event";
import { verifyAuth } from "@/lib/auth";

// 1. सभी Events फ़ेच करने के लिए
export async function GET() {
  try {
    await connectDB();
    const events = await Event.find().sort({ date: 1 }); // सबसे नज़दीकी तारीख का इवेंट पहले दिखेगा
    return NextResponse.json({ success: true, events }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// 2. नया Event जोड़ने के लिए (Admin Only)
export async function POST(req: Request) {
  try {
    const authResult = await verifyAuth(req);
    if (!authResult.success || !authResult.decoded || authResult.decoded.role !== "admin" && authResult.decoded.role !== "teacher") {
      return NextResponse.json({ success: false, message: "Unauthorized. Admins and Teachers only." }, { status: 401 });
    }

    await connectDB();
    const { title, description, date, location, organizer } = await req.json();

    if (!title || !description || !date || !location || !organizer) {
      return NextResponse.json({ success: false, message: "All fields are required" }, { status: 400 });
    }

    const newEvent = await Event.create({
      title,
      description,
      date,
      location,
      organizer,
      registeredUsers: [],
    });

    return NextResponse.json({ success: true, event: newEvent }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
