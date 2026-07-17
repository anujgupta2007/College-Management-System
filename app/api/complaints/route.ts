import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Complaint from "@/app/models/complaint";
import User from "@/models/User";
import { verifyAuth } from "@/lib/auth";

// 1. शिकायतें फ़ेच करने के लिए (Role-based GET)
export async function GET(req: Request) {
  try {
    const authResult = await verifyAuth(req);
    if (!authResult.success || !authResult.decoded) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { role, id } = authResult.decoded;

    // यूजर की ईमेल ढूंढें
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    let complaints;
    if (role === "admin") {
      // एडमिन को कॉलेज की सभी शिकायतें दिखेंगी
      complaints = await Complaint.find().sort({ createdAt: -1 });
    } else {
      // सामान्य स्टूडेंट्स/टीचर्स को केवल उनकी स्वयं की शिकायतें दिखेंगी
      complaints = await Complaint.find({ userEmail: user.email }).sort({ createdAt: -1 });
    }

    return NextResponse.json({ success: true, complaints }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// 2. नई शिकायत दर्ज करने के लिए (Student/Teacher Only)
export async function POST(req: Request) {
  try {
    const authResult = await verifyAuth(req);
    if (!authResult.success || !authResult.decoded) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { title, description } = await req.json();

    if (!title || !description) {
      return NextResponse.json({ success: false, message: "Title and description are required" }, { status: 400 });
    }

    const user = await User.findById(authResult.decoded.id);
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    const newComplaint = await Complaint.create({
      title,
      description,
      userEmail: user.email,
      status: "Pending",
    });

    return NextResponse.json({ success: true, complaint: newComplaint }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
