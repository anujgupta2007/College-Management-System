"use client";

import { useEffect, useState } from "react";
import { useComplaint } from "@/context/ComplaintContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function ComplaintsPage() {
  const { complaints, updateStatus, deleteComplaint } = useComplaint();
  const { role, isLoggedIn, user, authLoading } = useAuth();
  const router = useRouter();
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

  // Filter complaints based on role
  const displayedComplaints = role === "admin" 
    ? complaints 
    : complaints.filter(c => c.userEmail === user);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-16 mt-4 sm:mt-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10 w-full">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary mb-1">Support Tickets</h1>
          <p className="text-text-secondary text-sm font-medium">
            {role === "admin" ? "Manage and resolve student/teacher complaints" : "Track your raised issues and support tickets"}
          </p>
        </div>
        
        {role !== "admin" && (
          <Button onClick={() => router.push("/raise-complaint")} className="rounded-xl w-full sm:w-auto h-11 px-6 text-sm shrink-0">
            + Raise Complaint
          </Button>
        )}
      </div>

      {displayedComplaints.length === 0 ? (
        <div className="p-12 text-center text-text-secondary bg-bg-surface rounded-2xl border border-border-subtle shadow-sm">
          No complaints reported yet.
        </div>
      ) : (
        <div className="bg-bg-surface border border-border-subtle rounded-2xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-border-subtle bg-bg-surface-hover/30">
                  <th className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider px-6 py-4">Title</th>
                  <th className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider px-6 py-4">Description</th>
                  <th className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider px-6 py-4">Attachment</th>
                  {role === "admin" && (
                    <th className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider px-6 py-4">Raised By</th>
                  )}
                  <th className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider px-6 py-4">Status</th>
                  <th className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {displayedComplaints.map((c) => (
                  <tr key={c.id} className="hover:bg-bg-surface-hover/20 transition-all duration-150">
                    <td className="px-6 py-4.5 text-sm font-bold text-text-primary break-all max-w-[180px]">
                      {c.title}
                    </td>
                    <td className="px-6 py-4.5 text-sm font-medium text-text-secondary whitespace-pre-wrap break-all max-w-[280px]">
                      {c.description}
                    </td>
                    <td className="px-6 py-4.5 text-xs font-medium">
                      {c.attachmentUrl ? (
                        <div className="flex items-center gap-2">
                          {c.attachmentUrl.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                            <a
                              href={c.attachmentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group block relative shrink-0"
                            >
                              <img
                                src={c.attachmentUrl}
                                alt="Attachment"
                                className="w-12 h-12 object-cover rounded-xl border border-border-subtle group-hover:scale-105 transition-transform"
                              />
                            </a>
                          ) : (
                            <a
                              href={c.attachmentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-primary/10 text-accent-primary font-semibold hover:bg-accent-primary/20 transition-colors"
                            >
                              📎 {c.attachmentName || "View File"}
                            </a>
                          )}
                        </div>
                      ) : (
                        <span className="text-text-tertiary italic">None</span>
                      )}
                    </td>
                    {role === "admin" && (
                      <td className="px-6 py-4.5 text-sm font-medium text-text-secondary break-all">
                        {c.userEmail}
                      </td>
                    )}
                     <td className="px-6 py-4.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
                        c.status === "Resolved" 
                          ? "bg-status-approved-bg text-status-approved-text border-status-approved-border" 
                          : c.status === "Pending"
                            ? "bg-status-pending-bg text-status-pending-text border-status-pending-border"
                            : "bg-status-rejected-bg text-status-rejected-text border-status-rejected-border"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          c.status === "Resolved" 
                            ? "bg-status-approved-text" 
                            : c.status === "Pending"
                              ? "bg-status-pending-text"
                              : "bg-status-rejected-text"
                        }`}></span>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-4.5 text-right">
                      <div className="flex items-center justify-end gap-2.5">
                        {role === "admin" && c.status === "Pending" && (
                          <>
                            <button
                              onClick={() => updateStatus(c.id, "Resolved")}
                              className="px-3 py-1.5 text-xs font-bold rounded-lg border border-status-approved-border bg-status-approved-bg text-status-approved-text hover:bg-status-approved-text/10 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateStatus(c.id, "Rejected")}
                              className="px-3 py-1.5 text-xs font-bold rounded-lg border border-status-rejected-border bg-status-rejected-bg text-status-rejected-text hover:bg-status-rejected-text/10 transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {(role === "admin" || c.userEmail === user) && (
                          <button
                            onClick={() => deleteComplaint(c.id)}
                            className="p-1.5 rounded-lg border border-transparent hover:border-status-rejected-border text-status-rejected-text hover:bg-status-rejected-bg transition-colors"
                            title="Delete Ticket"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
