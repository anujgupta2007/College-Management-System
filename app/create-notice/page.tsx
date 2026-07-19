"use client";

import { useEffect, useState } from "react";
import { useNotice } from "@/context/NoticeContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import FileUpload from "@/components/ui/FileUpload";

export default function CreateNoticePage() {
  const { addNotice } = useNotice();
  const { role, isLoggedIn, user, authLoading } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (!isLoggedIn) {
        router.push("/login");
      } else if (role !== "admin" && role !== "teacher") {
        router.push("/dashboard");
      }
    }
  }, [isLoggedIn, role, authLoading, router]);

  if (authLoading || !isLoggedIn || (role !== "admin" && role !== "teacher")) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await addNotice({
        title,
        content,
        author: user || "",
        file: attachment,
      });
      setSuccess(true);
      setTimeout(() => {
        router.push("/notices");
      }, 1000);
    } catch (err) {
      setError("Failed to create notice. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-16 mt-4 sm:mt-8">
      <div className="bg-bg-surface border border-border-subtle p-8 md:p-10 rounded-[32px] shadow-2xl">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary mb-2">Publish Notice</h1>
          <p className="text-text-secondary font-medium">Broadcast an official announcement to all campus roles</p>
        </div>

        {error && (
          <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 text-sm font-semibold text-status-approved-text bg-status-approved-bg border border-status-approved-border rounded-2xl animate-in fade-in">
            Notice published successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Notice Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex. Mid-Semester Examinations Schedule 2026"
            required
          />

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Notice Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Provide all notice details here..."
              className="flex min-h-40 w-full rounded-2xl border border-border-subtle bg-bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary/60 text-text-primary"
              required
            />
          </div>

          <FileUpload
            label="Attach File (Optional)"
            onFileSelect={(file) => setAttachment(file)}
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
          />

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1 h-12 rounded-xl text-sm" 
              disabled={isLoading || success}
            >
              {isLoading ? "Publishing..." : "Publish Notice"}
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => router.push("/notices")} 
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
