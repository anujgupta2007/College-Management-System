import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Notice from "@/app/models/notice";
import { verifyAuth } from "@/lib/auth";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authResult = await verifyAuth(req);
    if (!authResult.success || !authResult.decoded || authResult.decoded.role !== "admin") {
      return NextResponse.json({ success: false, message: "Unauthorized. Admins only." }, { status: 401 });
    }

    await connectDB();
    const deletedNotice = await Notice.findByIdAndDelete(id);

    if (!deletedNotice) {
      return NextResponse.json({ success: false, message: "Notice not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Notice deleted successfully" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
