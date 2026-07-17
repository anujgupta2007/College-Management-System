import mongoose, { Document, Model, Schema } from "mongoose";

export interface INotice extends Document {
  title: string;
  content: string;
  author: string;
  attachmentName?: string;
   attachmentUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const noticeSchema = new Schema<INotice>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      default: "Admin",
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
    timestamps: true,
  }
);

if (mongoose.models && mongoose.models.Notice) {
  delete (mongoose as any).models.Notice;
}

const Notice: Model<INotice> = mongoose.model<INotice>("Notice", noticeSchema);

export default Notice;
