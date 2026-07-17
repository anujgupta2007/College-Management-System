import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Complaint from "@/app/models/complaint";
import { verifyAuth } from "@/lib/auth";

// PATCH: शिकायत का स्टेटस अपडेट करने के लिए (Admin Only)
export async function PATCH(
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
    const { status } = await req.json();

    if (!status) {
      return NextResponse.json({ success: false, message: "Status is required" }, { status: 400 });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedComplaint) {
      return NextResponse.json({ success: false, message: "Complaint not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, complaint: updatedComplaint }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// DELETE: शिकायत डिलीट करने के लिए (Admin Only or Owner Only)
export async function DELETE(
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
    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return NextResponse.json({ success: false, message: "Complaint not found" }, { status: 404 });
    }

    await Complaint.findByIdAndDelete(id);

    return NextResponse.json({ success: true, message: "Complaint deleted successfully" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
