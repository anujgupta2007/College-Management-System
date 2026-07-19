"use client";

import { useEffect, useState } from "react";
import { useComplaint } from "@/context/ComplaintContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function RaiseComplaintPage() {
  const { addComplaint } = useComplaint();
  const { role, isLoggedIn, user, authLoading } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (!isLoggedIn) {
        router.push("/login");
      } else if (role === "admin") {
        router.push("/complaints");
      }
    }
  }, [isLoggedIn, role, authLoading, router]);

  if (authLoading || !isLoggedIn || role === "admin") {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await addComplaint({
        title,
        description,
        userEmail: user || "",
      });
      setSuccess(true);
      setTimeout(() => {
        router.push("/complaints");
      }, 1000);
    } catch (err) {
      setError("Failed to submit ticket. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-16 mt-4 sm:mt-8">
      <div className="bg-bg-surface border border-border-subtle p-8 md:p-10 rounded-[32px] shadow-2xl">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary mb-2">Raise Support Ticket</h1>
          <p className="text-text-secondary font-medium">Submit a complaint or request official support</p>
        </div>

        {error && (
          <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 text-sm font-semibold text-status-approved-text bg-status-approved-bg border border-status-approved-border rounded-2xl animate-in fade-in">
            Ticket submitted successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Ticket Subject"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex. Water Dispenser Leakage in Block C"
            required
          />

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Detailed Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the issue in detail, listing timestamps, block names, severity..."
              className="flex min-h-40 w-full rounded-2xl border border-border-subtle bg-bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary/60 text-text-primary"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1 h-12 rounded-xl text-sm" 
              disabled={isLoading || success}
            >
              {isLoading ? "Submitting..." : "Submit Ticket"}
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => router.push("/complaints")} 
              className="h-12 rounded-xl text-sm px-8"
              disabled={isLoading || success}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
