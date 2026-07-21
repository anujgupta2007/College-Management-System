"use client";

import React, { createContext, useState, useContext, useEffect } from "react";
import { useAuth } from "./AuthContext";

import { toast } from "react-hot-toast";

export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved' | 'Rejected';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  status: ComplaintStatus;
  userEmail: string;
  date: string;
  attachmentName?: string;
  attachmentUrl?: string;
}

interface ComplaintContextType {
  complaints: Complaint[];
  addComplaint: (complaint: Omit<Complaint, "id" | "status" | "date"> & { file?: File | null }) => Promise<void>;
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
          attachmentName: c.attachmentName,
          attachmentUrl: c.attachmentUrl,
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

  const addComplaint = async (complaint: Omit<Complaint, "id" | "status" | "date"> & { file?: File | null }) => {
    try {
      let res: Response;
      if (complaint.file) {
        const formData = new FormData();
        formData.append("title", complaint.title);
        formData.append("description", complaint.description);
        formData.append("file", complaint.file);
        res = await fetch("/api/complaints", {
          method: "POST",
          body: formData,
        });
      } else {
        res = await fetch("/api/complaints", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(complaint),
        });
      }

      const data = await res.json();
      if (data.success && data.complaint) {
        const newComplaint: Complaint = {
          id: data.complaint._id,
          title: data.complaint.title,
          description: data.complaint.description,
          status: data.complaint.status || "Pending",
          userEmail: data.complaint.userEmail,
          date: data.complaint.createdAt || new Date().toISOString(),
          attachmentName: data.complaint.attachmentName,
          attachmentUrl: data.complaint.attachmentUrl,
        };

        // Real-time instant state update with Pending status (0ms delay)
        setComplaints((prev) => [newComplaint, ...prev]);
        toast.success("Complaint submitted successfully!");
      } else {
        toast.error(data.message || "Failed to submit complaint.");
      }
    } catch (err) {
      console.error("Error adding complaint:", err);
      toast.error("Failed to submit complaint.");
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
        toast.success(`Status updated to ${status}`);
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      toast.error("Failed to update status");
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
        toast.success("Complaint deleted successfully");
      } else {
        toast.error(data.message || "Failed to delete complaint");
      }
    } catch (err) {
      console.error("Error deleting complaint:", err);
      toast.error("Failed to delete complaint");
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
