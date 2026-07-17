"use client";

import React, { createContext, useState, useContext, useEffect } from "react";
import { useAuth } from "./AuthContext";

export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved' | 'Rejected';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  status: ComplaintStatus;
  userEmail: string;
  date: string;
}

interface ComplaintContextType {
  complaints: Complaint[];
  addComplaint: (complaint: Omit<Complaint, "id" | "status" | "date">) => Promise<void>;
  updateStatus: (id: string, status: ComplaintStatus) => Promise<void>;
  deleteComplaint: (id: string) => Promise<void>;
}

const ComplaintContext = createContext<ComplaintContextType | undefined>(undefined);

export const ComplaintProvider = ({ children }: { children: React.ReactNode }) => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const { isLoggedIn } = useAuth();

  const fetchComplaints = async () => {
    try {
      const res = await fetch("/api/complaints");
      const data = await res.json();
      if (data.success) {
        const mapped = data.complaints.map((c: any) => ({
          id: c._id,
          title: c.title,
          description: c.description,
          status: c.status,
          userEmail: c.userEmail,
          date: c.createdAt || c.date,
        }));
        setComplaints(mapped);
      }
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchComplaints();
    } else {
      setComplaints([]);
    }
  }, [isLoggedIn]);

  const addComplaint = async (complaint: Omit<Complaint, "id" | "status" | "date">) => {
    try {
      const res = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(complaint),
      });
      const data = await res.json();
      if (data.success) {
        await fetchComplaints(); // Refresh list from DB
      }
    } catch (err) {
      console.error("Error adding complaint:", err);
    }
  };

  const updateStatus = async (id: string, status: ComplaintStatus) => {
    try {
      const res = await fetch(`/api/complaints/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        setComplaints((prev) =>
          prev.map((c) => (c.id === id ? { ...c, status } : c))
        );
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const deleteComplaint = async (id: string) => {
    try {
      const res = await fetch(`/api/complaints/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setComplaints((prev) => prev.filter((c) => c.id !== id));
      }
    } catch (err) {
      console.error("Error deleting complaint:", err);
    }
  };

  return (
    <ComplaintContext.Provider value={{ complaints, addComplaint, updateStatus, deleteComplaint }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaint = () => {
  const context = useContext(ComplaintContext);
  if (!context) {
    throw new Error("useComplaint must be used within a ComplaintProvider");
  }
  return context;
};
