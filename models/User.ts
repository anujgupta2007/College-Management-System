import mongoose, { Document, Model, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  googleId?: string;
  avatar?: string;
  role: "student" | "teacher" | "admin";
  studentId?: string; // For students
  branch?: string;    // For students
  department?: string; // For teachers
  designation?: string; // For teachers
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email address",
      ],
    },
    password: {
      type: String,
      required: false, // Optional for Google OAuth users
      select: false,
    },
    googleId: {
      type: String,
      required: false,
    },
    avatar: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
      required: true,
    },
    // Student specific fields
    studentId: { type: String, required: false },
    branch: { type: String, required: false },
    // Teacher specific fields
    department: { type: String, required: false },
    designation: { type: String, required: false },
  },
  {
    timestamps: true,
  }
);

if (mongoose.models && mongoose.models.User) {
  delete (mongoose as any).models.User;
}

const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);

export default User;
