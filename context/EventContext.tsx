"use client";

import React, { createContext, useState, useContext, useEffect } from "react";

import { toast } from "react-hot-toast";

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  organizer: string;
  registeredUsers: string[];
}

interface EventContextType {
  events: Event[];
  addEvent: (event: Omit<Event, "id" | "registeredUsers">) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  registerForEvent: (eventId: string, userEmail: string) => Promise<void>;
  unregisterFromEvent: (eventId: string, userEmail: string) => Promise<void>;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider = ({ children }: { children: React.ReactNode }) => {
  const [events, setEvents] = useState<Event[]>([]);

  const fetchEvents = async () => {
    try {
      const res = await fetch("/api/events");
      const data = await res.json();
      if (data.success) {
        const mapped = data.events.map((e: any) => ({
          id: e._id,
          title: e.title,
          description: e.description,
          date: e.date,
          location: e.location,
          organizer: e.organizer,
          registeredUsers: e.registeredUsers || [],
        }));
        setEvents(mapped);
      }
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const addEvent = async (event: Omit<Event, "id" | "registeredUsers">) => {
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(event),
      });
      const data = await res.json();
      if (data.success) {
        await fetchEvents(); // Refresh lists from DB
        toast.success("Event created successfully!");
      } else {
        toast.error(data.message || "Failed to create event.");
      }
    } catch (err) {
      console.error("Error adding event:", err);
      toast.error("Error creating event.");
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      const res = await fetch(`/api/events/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setEvents((prev) => prev.filter((event) => event.id !== id));
        toast.success("Event deleted successfully!");
      } else {
        toast.error(data.message || "Failed to delete event.");
      }
    } catch (err) {
      console.error("Error deleting event:", err);
      toast.error("Error deleting event.");
    }
  };

  const handleRegisterToggle = async (eventId: string) => {
    try {
      const res = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        setEvents((prev) =>
          prev.map((event) =>
            event.id === eventId
              ? { ...event, registeredUsers: data.event.registeredUsers }
              : event
          )
        );
        toast.success(data.message || "Event registration status updated!");
      } else {
        toast.error(data.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Error registering/unregistering:", err);
      toast.error("Error updating registration.");
    }
  };

  const registerForEvent = async (eventId: string, userEmail: string) => {
    await handleRegisterToggle(eventId);
  };

  const unregisterFromEvent = async (eventId: string, userEmail: string) => {
    await handleRegisterToggle(eventId);
  };

  return (
    <EventContext.Provider value={{ events, addEvent, deleteEvent, registerForEvent, unregisterFromEvent }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvent = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEvent must be used within an EventProvider");
  }
  return context;
};

