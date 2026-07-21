"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useComplaint } from "@/context/ComplaintContext";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function CreateComplaintPage() {
  const { isLoggedIn, user, role, authLoading } = useAuth();
  const { addComplaint } = useComplaint();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, authLoading, router]);

  if (authLoading || !isLoggedIn) {
    return null;
  }

  if (role === "admin") {
    return (
      <div className="flex h-screen items-center justify-center p-6 flex-col gap-4">
        <h1 className="text-2xl font-bold text-red-500">Admins cannot raise complaints.</h1>
        <Button onClick={() => router.push("/dashboard")}>Back to Dashboard</Button>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      if (selectedFile.type.startsWith("image/")) {
        setFilePreview(URL.createObjectURL(selectedFile));
      } else {
        setFilePreview(null);
      }
    }
  };

  const removeFile = () => {
    setFile(null);
    setFilePreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      setError("Title and description are required.");
      return;
    }

    setIsLoading(true);
    try {
      await addComplaint({
        title,
        description,
        userEmail: user || "unknown",
        file,
      });

      router.push("/complaints");
    } catch (err) {
      setError("Failed to submit complaint. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-12 mt-4 sm:mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Raise Complaint</h1>
        <Button variant="secondary" onClick={() => router.push("/complaints")} className="w-full sm:w-auto">
          Cancel
        </Button>
      </div>

      <div className="bg-bg-surface p-6 sm:p-8 border border-border-subtle rounded-[24px] sm:rounded-[32px] shadow-xl">
        <p className="mb-8 text-text-secondary">
          Please describe your issue clearly so the administration can resolve it as quickly as possible.
        </p>

        {error && (
          <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Complaint Subject"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Broken AC in Lecture Hall 3"
          />

          <div>
            <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">
              Detailed Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide as much detail as possible..."
              className="w-full h-40 px-4 py-3 bg-bg-surface border border-border-subtle rounded-2xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary/60 transition-all"
            ></textarea>
          </div>

          {/* Attachment Upload Section */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Attach Image or Document (Optional)
            </label>
            <div className="border-2 border-dashed border-border-subtle hover:border-accent-primary/50 rounded-2xl p-4 sm:p-6 transition-colors bg-accent-primary/5 text-center">
              {!file ? (
                <label className="cursor-pointer flex flex-col items-center justify-center space-y-2">
                  <svg className="w-10 h-10 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <span className="text-sm font-semibold text-accent-primary">Click to upload image or document</span>
                  <span className="text-xs text-text-tertiary">PNG, JPG, PDF, DOCX up to 10MB</span>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept="image/*,.pdf,.doc,.docx"
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between p-3 bg-bg-surface rounded-xl border border-border-subtle">
                  <div className="flex items-center space-x-3 truncate">
                    {filePreview ? (
                      <img src={filePreview} alt="Preview" className="w-12 h-12 object-cover rounded-lg" />
                    ) : (
                      <div className="w-10 h-10 bg-accent-primary/10 text-accent-primary font-bold text-xs rounded-lg flex items-center justify-center">
                        FILE
                      </div>
                    )}
                    <div className="text-left truncate">
                      <p className="text-sm font-semibold text-text-primary truncate">{file.name}</p>
                      <p className="text-xs text-text-tertiary">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="text-status-rejected-text hover:bg-status-rejected-bg p-2 rounded-lg transition-colors font-bold text-xs"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full h-14 rounded-2xl text-base font-bold" disabled={isLoading}>
            {isLoading ? "Submitting..." : "Submit Complaint"}
          </Button>
        </form>
      </div>
    </div>
  );
}
