"use client";

import React, { useState } from "react";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email) {
      setError("Please enter your email address");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setMessage("Password reset link has been sent to your email!");
      } else {
        setError(data.message || "Failed to send reset link.");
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
            <h2 className="text-3xl font-black text-text-primary tracking-tighter mb-2">Forgot Password</h2>
            <p className="text-text-secondary text-sm font-medium">
              Enter your registered email to receive a password reset link
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-approved-text bg-status-approved-bg border border-status-approved-border rounded-2xl">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="yourname@college.edu"
              required
            />

            <Button type="submit" className="w-full h-12 text-sm" disabled={isLoading}>
              {isLoading ? "Sending Link..." : "Send Reset Link"}
            </Button>

            <div className="text-center pt-2">
              <Link href="/login" className="text-xs text-accent-primary font-bold hover:underline">
                ← Back to Sign In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
