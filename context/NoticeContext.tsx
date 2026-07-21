"use client";

import React, { createContext, useState, useContext, useEffect } from "react";

import { toast } from "react-hot-toast";

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  attachmentName?: string;
  attachmentUrl?: string;
}

interface NoticeContextType {
  notices: Notice[];
  addNotice: (notice: Omit<Notice, "id" | "date"> & { file?: File | null }) => Promise<void>;
  deleteNotice: (id: string) => Promise<void>;
}

const NoticeContext = createContext<NoticeContextType | undefined>(undefined);

export const NoticeProvider = ({ children }: { children: React.ReactNode }) => {
  const [notices, setNotices] = useState<Notice[]>([]);

  const fetchNotices = async () => {
    try {
      const res = await fetch("/api/notices");
      const data = await res.json();
      if (data.success) {
        const mapped = data.notices.map((n: any) => ({
          id: n._id,
          title: n.title,
          content: n.content,
          date: n.createdAt || n.date,
          author: n.author,
          attachmentName: n.attachmentName,
          attachmentUrl: n.attachmentUrl,
        }));
        setNotices(mapped);
      }
    } catch (err) {
      console.error("Error fetching notices:", err);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const addNotice = async (notice: Omit<Notice, "id" | "date"> & { file?: File | null }) => {
    try {
      const formData = new FormData();
      formData.append("title", notice.title);
      formData.append("content", notice.content);
      if (notice.author) {
        formData.append("author", notice.author);
      }
      if (notice.file) {
        formData.append("file", notice.file);
      } else if (notice.attachmentName) {
        formData.append("attachmentName", notice.attachmentName);
      }

      const res = await fetch("/api/notices", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        await fetchNotices(); // Refresh lists from DB
        toast.success("Notice published successfully!");
      } else {
        toast.error(data.message || "Failed to publish notice.");
      }
    } catch (err) {
      console.error("Error adding notice:", err);
      toast.error("Error publishing notice.");
    }
  };

  const deleteNotice = async (id: string) => {
    try {
      const res = await fetch(`/api/notices/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setNotices((prev) => prev.filter((notice) => notice.id !== id));
        toast.success("Notice deleted successfully!");
      } else {
        toast.error(data.message || "Failed to delete notice.");
      }
    } catch (err) {
      console.error("Error deleting notice:", err);
      toast.error("Error deleting notice.");
    }
  };

  return (
    <NoticeContext.Provider value={{ notices, addNotice, deleteNotice }}>
      {children}
    </NoticeContext.Provider>
  );
};

export const useNotice = () => {
  const context = useContext(NoticeContext);
  if (!context) {
    throw new Error("useNotice must be used within a NoticeProvider");
  }
  return context;
};
