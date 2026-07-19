import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Notice from "@/app/models/notice"; // आपके मॉडल्स का पाथ
import { verifyAuth } from "@/lib/auth";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// 1. सभी Notices फ़ेच करने के लिए (Public Route)
export async function GET() {
  try {
    await connectDB();
    const notices = await Notice.find().sort({ createdAt: -1 }); // नए नोटिस सबसे पहले दिखेंगे
    return NextResponse.json({ success: true, notices }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// 2. नया Notice पब्लिश करने के लिए (Protected - Admin Only Route)
export async function POST(req: Request) {
  try {
    // ऑथेंटिकेशन वैलिडेट करें
    const authResult = await verifyAuth(req);
    if (!authResult.success || !authResult.decoded) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    // केवल एडमिन नोटिस बना सकता है
    if (authResult.decoded.role !== "admin" && authResult.decoded.role !== "teacher") {
      return NextResponse.json({ success: false, message: "Forbidden. Admins and Teachers only." }, { status: 403 });
    }

    await connectDB();
    
    // Parse form data
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const file = formData.get("file") as File | null;
    const author = formData.get("author") as string || "Admin";


    if (!title || !content) {
      return NextResponse.json({ success: false, message: "Title and Content are required" }, { status: 400 });
    }

    let attachmentName = "";
    let attachmentUrl = "";

    if (file && file.size > 0) {
      attachmentName = file.name;
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // public/uploads folder path
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      
      // Ensure directory exists
      await mkdir(uploadDir, { recursive: true });

      const filename = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
      const filePath = path.join(uploadDir, filename);

      await writeFile(filePath, buffer);
      attachmentUrl = `/uploads/${filename}`;
    }

    const newNotice = await Notice.create({
      title,
      content,
      attachmentName: attachmentName || undefined,
      attachmentUrl: attachmentUrl || undefined,
      author: author, // या authResult.decoded से यूजर का नाम निकाल सकते हैं
    });

    return NextResponse.json({ success: true, notice: newNotice }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
