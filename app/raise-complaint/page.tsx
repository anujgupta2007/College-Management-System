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
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [error, setError] = useState("");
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
        file,
      });
      router.push("/complaints");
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

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1 h-12 rounded-xl text-sm" 
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Ticket"}
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => router.push("/complaints")} 
              className="h-12 rounded-xl text-sm px-8"
              disabled={isLoading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
