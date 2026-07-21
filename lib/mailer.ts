import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendOtpEmail = async (email: string, otp: string) => {
  const mailOptions = {
    from: `"College Portal" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Verification OTP Code",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; rounded: 12px; background-color: #09090b; color: #f5f5f7;">
        <h2 style="color: #3b82f6; text-align: center;">College Management Portal</h2>
        <p style="font-size: 16px;">Hello,</p>
        <p style="font-size: 14px; color: #a1a1aa;">Your verification OTP for registration is:</p>
        <div style="text-align: center; margin: 30px 0;">
          <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #3b82f6; background-color: #141417; padding: 12px 24px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); display: inline-block;">
            ${otp}
          </span>
        </div>
        <p style="font-size: 12px; color: #71717a; text-align: center;">This OTP is valid for 5 minutes. Do not share it with anyone.</p>
      </div>
    `,
  };

  return await transporter.sendMail(mailOptions);
};

export const sendResetPasswordEmail = async (email: string, resetLink: string) => {
  const mailOptions = {
    from: `"College Portal" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Password Reset Request",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; border: 1px solid #e0e0e0; border-radius: 16px; background-color: #09090b; color: #f5f5f7;">
        <h2 style="color: #6366f1; text-align: center; margin-bottom: 20px;">Reset Your Password</h2>
        <p style="font-size: 14px; color: #a1a1aa; line-height: 1.6;">
          We received a request to reset your password for your College Portal account. Click the button below to set up a new password:
        </p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${resetLink}" style="background-color: #6366f1; color: #ffffff; padding: 14px 28px; text-decoration: none; font-weight: bold; font-size: 14px; border-radius: 12px; display: inline-block; box-shadow: 0 4px 14px rgba(99,102,241,0.4);">
            Reset Password
          </a>
        </div>
        <p style="font-size: 12px; color: #71717a; text-align: center; line-height: 1.5;">
          This link will expire in <strong>15 minutes</strong>. If you did not request a password reset, please ignore this email.
        </p>
      </div>
    `,
  };
  return await transporter.sendMail(mailOptions);
};