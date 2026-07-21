import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Complaint from "@/app/models/complaint";
import User from "@/models/User";
import { verifyAuth } from "@/lib/auth";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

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

    const user = await User.findById(authResult.decoded.id);
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    let title = "";
    let description = "";
    let attachmentName = "";
    let attachmentUrl = "";

    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      title = (formData.get("title") as string) || "";
      description = (formData.get("description") as string) || "";
      const file = formData.get("file") as File | null;

      if (file && file.size > 0) {
        attachmentName = file.name;
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uploadDir = path.join(process.cwd(), "public", "uploads");
        await mkdir(uploadDir, { recursive: true });

        const filename = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
        const filePath = path.join(uploadDir, filename);

        await writeFile(filePath, buffer);
        attachmentUrl = `/uploads/${filename}`;
      }
    } else {
      const body = await req.json();
      title = body.title;
      description = body.description;
    }

    if (!title || !description) {
      return NextResponse.json({ success: false, message: "Title and description are required" }, { status: 400 });
    }

    const newComplaint = await Complaint.create({
      title,
      description,
      userEmail: user.email,
      status: "Pending",
      attachmentName: attachmentName || undefined,
      attachmentUrl: attachmentUrl || undefined,
    });

    return NextResponse.json({ success: true, complaint: newComplaint }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
