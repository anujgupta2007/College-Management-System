"use client";

import { useEffect, useState } from "react";
import { useEvent } from "@/context/EventContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function EventsPage() {
  const { events, registerForEvent, unregisterFromEvent, deleteEvent } = useEvent();
  const { role, isLoggedIn, user, authLoading } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!authLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, authLoading, router]);

  if (authLoading || !isLoggedIn) {
    return null;
  }

  // Filter events based on date
  const now = Date.now();
  const upcomingEvents = events.filter((event) => new Date(event.date).getTime() >= now);
  const pastEvents = events.filter((event) => new Date(event.date).getTime() < now);
  const displayedEvents = activeTab === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-16 mt-4 sm:mt-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10 w-full">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary mb-1">Events</h1>
          <p className="text-text-secondary text-sm font-medium">Coordinate, RSVP and explore campus events</p>
        </div>
        
        {role === "admin" && (
          <Button onClick={() => router.push("/create-event")} className="rounded-xl w-full sm:w-auto h-11 px-6 text-sm shrink-0">
            + New Event
          </Button>
        )}
      </div>

      {/* Modern Slider Pill Tab Toggles */}
      <div className="flex bg-bg-surface border border-border-subtle p-1 rounded-2xl w-full sm:w-fit gap-1 mb-8 shadow-sm">
        <button 
          onClick={() => setActiveTab("upcoming")}
          className={`flex-1 sm:flex-none text-xs font-bold py-2.5 px-6 rounded-xl transition-all duration-200 cursor-pointer ${
            activeTab === "upcoming" 
              ? "bg-accent-primary/10 text-accent-primary border border-accent-primary/10 shadow-[0_0_10px_rgba(99,102,241,0.05)]" 
              : "text-text-secondary hover:text-text-primary hover:bg-bg-surface-hover border border-transparent"
          }`}
        >
          Upcoming Events
        </button>
        <button 
          onClick={() => setActiveTab("past")}
          className={`flex-1 sm:flex-none text-xs font-bold py-2.5 px-6 rounded-xl transition-all duration-200 cursor-pointer ${
            activeTab === "past" 
              ? "bg-accent-primary/10 text-accent-primary border border-accent-primary/10 shadow-[0_0_10px_rgba(99,102,241,0.05)]" 
              : "text-text-secondary hover:text-text-primary hover:bg-bg-surface-hover border border-transparent"
          }`}
        >
          Past Events
        </button>
      </div>

      {/* Events Grid */}
      {displayedEvents.length === 0 ? (
        <div className="p-12 text-center text-text-secondary bg-bg-surface rounded-2xl border border-border-subtle shadow-sm">
          No {activeTab} events found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedEvents.map((event) => {
            const isRegistered = event.registeredUsers?.includes(user || "") || false;
            return (
              <div 
                key={event.id} 
                className="flex flex-col justify-between p-6 bg-bg-surface border border-border-subtle rounded-2xl shadow-md transition-all duration-300 hover:border-zinc-700 min-h-[300px] overflow-hidden"
              >
                <div>
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <h3 className="text-lg font-bold tracking-tight text-text-primary break-words line-clamp-2">
                      {event.title}
                    </h3>
                    {role === "admin" && (
                      <button 
                        onClick={() => deleteEvent(event.id)}
                        className="text-status-rejected-text hover:bg-status-rejected-bg border border-transparent hover:border-status-rejected-border p-1.5 rounded-lg transition-all shrink-0"
                        title="Delete Event"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                      </button>
                    )}
                  </div>
                  
                  <p className="text-text-secondary text-sm mb-6 leading-relaxed line-clamp-3 break-words whitespace-pre-wrap">
                    {event.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-border-subtle">
                  <div className="space-y-2 text-xs font-semibold text-text-secondary">
                    {/* Date */}
                    <div className="flex items-center gap-2">
                      <svg className="shrink-0 text-text-tertiary" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                      <span>{mounted ? new Date(event.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : ""}</span>
                    </div>
                    {/* Location */}
                    <div className="flex items-center gap-2">
                      <svg className="shrink-0 text-text-tertiary" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span className="truncate max-w-[200px]" title={event.location}>{event.location}</span>
                    </div>
                    {/* Organizer */}
                    <div className="flex items-center gap-2">
                      <svg className="shrink-0 text-text-tertiary" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      <span className="truncate max-w-[200px]" title={event.organizer}>{event.organizer}</span>
                    </div>
                  </div>

                  {/* Soft Badge chip for attendance count */}
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/15 rounded-lg">
                    <svg className="shrink-0 w-3 h-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                    <span>{event.registeredUsers?.length || 0} Attending</span>
                  </div>

                  {/* RSVP button (Disable for past events) */}
                  {activeTab === "upcoming" && (
                    <button 
                      onClick={() => isRegistered ? unregisterFromEvent(event.id, user || "") : registerForEvent(event.id, user || "")}
                      className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer text-center outline-none ${
                        isRegistered 
                          ? "bg-status-approved-bg text-status-approved-text border border-status-approved-border hover:bg-status-approved-bg/85" 
                          : "bg-accent-primary hover:brightness-110 text-white shadow-md shadow-accent-primary/10"
                      }`}
                    >
                      {isRegistered ? "✓ Attending (RSVPed)" : "+ RSVP for Event"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
