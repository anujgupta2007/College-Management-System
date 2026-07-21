"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Invalid or missing reset token link.");
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!token) {
      setError("Invalid reset token link.");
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
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMsg("Password reset successfully! Redirecting to login...");
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        setError(data.message || "Failed to reset password.");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center p-6 bg-bg-base relative overflow-hidden">
      <div className="w-full max-w-md z-10">
        <div className="bg-bg-surface border border-border-subtle p-8 md:p-10 rounded-[32px] shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-text-primary tracking-tighter mb-2">Set New Password</h2>
            <p className="text-text-secondary text-sm font-medium">
              Create a new secure password for your account
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-approved-text bg-status-approved-bg border border-status-approved-border rounded-2xl">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
            />

            <Input
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
            />

            <Button type="submit" className="w-full h-12 text-sm" disabled={isLoading || !token}>
              {isLoading ? "Updating Password..." : "Update Password"}
            </Button>

            <div className="text-center pt-2">
              <Link href="/login" className="text-xs text-accent-primary font-bold hover:underline">
                ← Return to Sign In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-text-secondary">Loading...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
