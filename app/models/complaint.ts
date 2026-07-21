import mongoose, { Document, Model, Schema } from "mongoose";

export interface IComplaint extends Document {
  title: string;
  description: string;
  status: "Pending" | "In Progress" | "Resolved" | "Rejected";
  userEmail: string;
  attachmentName?: string;
  attachmentUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const complaintSchema = new Schema<IComplaint>(
  {
    title: {
      type: String,
      required: [true, "Complaint title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Rejected"],
      default: "Pending",
    },
    userEmail: {
      type: String,
      required: [true, "User email is required"],
      lowercase: true,
    },
    attachmentName: {
      type: String,
      required: false,
    },
    attachmentUrl: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true, // इससे createdAt और updatedAt आटोमेटिकली जनरेट होंगे
  }
);

// Next.js में डेवलपमेंट के दौरान हॉट-रीलोडिंग से बचने के लिए
if (mongoose.models && mongoose.models.Complaint) {
  delete (mongoose as any).models.Complaint;
}

const Complaint: Model<IComplaint> = mongoose.model<IComplaint>("Complaint", complaintSchema);

export default Complaint;
