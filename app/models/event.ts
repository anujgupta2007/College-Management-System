import mongoose, { Document, Model, Schema } from "mongoose";

export interface IEvent extends Document {
  title: string;
  description: string;
  date: Date;
  location: string;
  organizer: string;
  registeredUsers: string[]; // इवेंट में भाग लेने वाले स्टूडेंट्स के ईमेल्स की लिस्ट
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
    },
    organizer: {
      type: String,
      required: [true, "Organizer is required"],
    },
    registeredUsers: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

if (mongoose.models && mongoose.models.Event) {
  delete (mongoose as any).models.Event;
}

const Event: Model<IEvent> = mongoose.model<IEvent>("Event", eventSchema);

export default Event;
