"use client";

import { useEffect, useState } from "react";
import { useEvent } from "@/context/EventContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function CreateEventPage() {
  const { addEvent } = useEvent();
  const { role, isLoggedIn, authLoading } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [organizer, setOrganizer] = useState("");
  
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
    if (!title.trim() || !description.trim() || !date || !location.trim() || !organizer.trim()) {
      setError("All fields are required.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Mock network delay
      await new Promise((resolve) => setTimeout(resolve, 600));
      await addEvent({
        title,
        description,
        date: new Date(date).toISOString(),
        location,
        organizer,
      });
      setSuccess(true);
      setTimeout(() => {
        router.push("/events");
      }, 1000);
    } catch (err) {
      setError("Failed to create event. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-16 mt-4 sm:mt-8">
      <div className="bg-bg-surface border border-border-subtle p-8 md:p-10 rounded-[32px] shadow-2xl">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary mb-2">Create Event</h1>
          <p className="text-text-secondary font-medium">Schedule a campus event, set RSVP options and coordinate</p>
        </div>

        {error && (
          <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 text-sm font-semibold text-status-approved-text bg-status-approved-bg border border-status-approved-border rounded-2xl animate-in fade-in">
            Event created successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex. Annual Cultural Fest 2026"
            required
          />

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Event Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a detailed description of the event, scheduling details, guest lists..."
              className="flex min-h-32 w-full rounded-2xl border border-border-subtle bg-bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary/60 text-text-primary"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              label="Date & Time"
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <Input
              label="Organizer"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              placeholder="Ex. Computer Science Dept"
              required
            />
          </div>

          <Input
            label="Location / Venue"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Ex. Main Auditorium, Block A"
            required
          />

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1 h-12 rounded-xl text-sm" 
              disabled={isLoading || success}
            >
              {isLoading ? "Creating..." : "Create Event"}
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => router.push("/events")} 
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
