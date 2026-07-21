import { z } from "zod";

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const validateEmailFormat = (email: string): boolean => {
  return EMAIL_REGEX.test(email.trim());
};

export const validatePasswordStrength = (password: string): string | null => {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters long";
  if (/\s/.test(password)) return "Password must not contain spaces";
  if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter (A-Z)";
  if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter (a-z)";
  if (!/\d/.test(password)) return "Password must contain at least one number (0-9)";
  if (!/[@#$%^&*!?~`_+\-=\[\]{};':"\\|,.<>\/]/.test(password)) {
    return "Password must contain at least one special character (e.g. @#$%^&*!?)";
  }
  return null;
};

export const passwordZodSchema = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .refine((val) => !/\s/.test(val), "Password must not contain spaces")
  .refine((val) => /[A-Z]/.test(val), "Password must contain at least one uppercase letter (A-Z)")
  .refine((val) => /[a-z]/.test(val), "Password must contain at least one lowercase letter (a-z)")
  .refine((val) => /\d/.test(val), "Password must contain at least one number (0-9)")
  .refine(
    (val) => /[@#$%^&*!?~`_+\-=\[\]{};':"\\|,.<>\/]/.test(val),
    "Password must contain at least one special character (e.g. @#$%^&*!?)"
  );

export const signupZodSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z
    .string()
    .min(1, "Email address is required")
    .refine(
      (val) => EMAIL_REGEX.test(val.trim()),
      "Please enter a valid email format (e.g. name@domain.com)"
    ),
  password: passwordZodSchema,
  role: z.enum(["student", "teacher"], {
    message: "Please select a valid role",
  }),
});

export const ROLL_NUMBER_REGEX = /^[a-zA-Z0-9]{5,15}$/;

export const validateRollNumber = (rollNo: string): string | null => {
  if (!rollNo || !rollNo.trim()) return "Student Roll Number is required";
  if (/\s/.test(rollNo)) return "Roll Number must not contain spaces";
  if (rollNo.length < 5) return "Roll Number must be at least 5 characters long";
  if (rollNo.length > 15) return "Roll Number cannot exceed 15 characters";
  if (!/^[a-zA-Z0-9]+$/.test(rollNo)) return "Roll Number must contain only letters and numbers (no special characters)";
  return null;
};
