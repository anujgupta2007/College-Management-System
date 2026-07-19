"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");
  const [verificationValue, setVerificationValue] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!email || !verificationValue || !newPassword || !confirmPassword) {
      setError("Please fill out all fields.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          role,
          verificationValue,
          newPassword,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/login");
        }, 3000);
      } else {
        setError(data.message || "Failed to reset password. Please check your inputs.");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  const getPlaceholderLabel = () => {
    if (role === "student") return "Student Roll No.";
    if (role === "teacher") return "Department (e.g. Computer Science)";
    return "Admin Authorization Key";
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center p-6 bg-bg-base relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-1/2 translate-x-1/2 w-full h-full max-w-4xl opacity-40 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-accent-primary/10 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-1/2 left-1/4 w-96 h-96 bg-accent-secondary/10 rounded-full blur-[128px]"></div>
      </div>

      <div className="w-full max-w-md z-10">
        <div className="bg-bg-surface border border-border-subtle p-8 md:p-10 rounded-[32px] shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-black text-text-primary tracking-tighter mb-3">Reset Password</h2>
            <p className="text-text-secondary font-medium">Verify your identity to reset password</p>
          </div>

          {error && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-approved-text bg-status-approved-bg border border-status-approved-border rounded-2xl animate-in fade-in slide-in-from-top-1">
              Password reset successfully! Redirecting you to login...
            </div>
          )}

          <form className="space-y-6" onSubmit={handleReset}>
            {/* Role selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Select Your Role</label>
              <div className="grid grid-cols-3 gap-2.5">
                {["student", "teacher", "admin"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      setVerificationValue("");
                    }}
                    className={`py-2.5 px-3 text-xs font-bold capitalize rounded-xl border transition-all duration-200 ${
                      role === r
                        ? "bg-accent-primary/10 border-accent-primary text-accent-primary shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                        : "bg-bg-surface border-border-subtle text-text-secondary hover:border-zinc-700 hover:bg-bg-surface-hover"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Email Address"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ex. student@college.edu"
              required
            />

            <Input
              label={getPlaceholderLabel()}
              id="verification"
              type="text"
              value={verificationValue}
              onChange={(e) => setVerificationValue(e.target.value)}
              placeholder={`Enter your ${getPlaceholderLabel()}`}
              required
            />

            <Input
              label="New Password"
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
            />

            <Input
              label="Confirm New Password"
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
            />

            <Button type="submit" className="w-full h-14 text-base mt-2" disabled={isLoading || success}>
              {isLoading ? "Resetting..." : "Reset Password"}
            </Button>

            <div className="text-center pt-6 mt-4 border-t border-border-subtle">
              <p className="text-sm text-text-secondary font-medium">
                Remember your password?{" "}
                <Link href="/login" className="text-accent-primary font-bold hover:underline hover:text-indigo-400 transition-colors">
                  Go back to Login
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
