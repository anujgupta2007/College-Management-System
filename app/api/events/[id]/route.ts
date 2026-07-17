import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Event from "@/app/models/event";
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
    const deletedEvent = await Event.findByIdAndDelete(id);

    if (!deletedEvent) {
      return NextResponse.json({ success: false, message: "Event not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Event deleted successfully" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
