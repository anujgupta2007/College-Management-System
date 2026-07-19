"use client";

import { useEffect, useState } from "react";
import { useNotice } from "@/context/NoticeContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function NoticesPage() {
  const { notices, deleteNotice } = useNotice();
  const { role, isLoggedIn, authLoading } = useAuth();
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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-16 mt-4 sm:mt-8">
      <div className="flex items-center justify-between gap-4 mb-10">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary">Notices</h1>
        {role === "admin" && (
          <Button onClick={() => router.push("/create-notice")} className="rounded-xl w-full sm:w-auto h-11 px-6 text-sm">
            + New Notice
          </Button>
        )}
      </div>

      <div className="grid gap-6">
        {notices.length === 0 ? (
          <div className="p-12 text-center text-text-secondary bg-bg-surface rounded-2xl border border-border-subtle">
            No notices published yet.
          </div>
        ) : (
          notices.map((notice) => (
            <div key={notice.id} className="p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-2xl transition-all duration-300 hover:border-zinc-700 min-w-0 w-full overflow-hidden shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-text-primary break-words">
                    {notice.title}
                  </h2>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] font-bold text-text-tertiary uppercase tracking-wider min-w-0 w-full">
                    <span className="text-accent-primary">By {notice.author}</span>
                    <span>•</span>
                    <span>{mounted ? new Date(notice.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : ""}</span>
                  </div>
                </div>
                {role === "admin" && (
                  <button 
                    onClick={() => deleteNotice(notice.id)}
                    className="text-status-rejected-text hover:bg-status-rejected-bg border border-transparent hover:border-status-rejected-border p-2 rounded-xl transition-all shrink-0 ml-4"
                    title="Delete Notice"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                  </button>
                )}
              </div>
              
              <p className="text-text-secondary mt-4 leading-relaxed whitespace-pre-wrap break-words text-sm sm:text-base w-full max-w-full">
                {notice.content}
              </p>

              {notice.attachmentName && (
                notice.attachmentUrl ? (
                  <div className="mt-6 flex items-center justify-between p-3 bg-bg-surface-hover/80 text-text-primary rounded-xl border border-border-subtle max-w-md w-full sm:w-fit min-w-0 transition-colors overflow-hidden group hover:border-zinc-700">
                    <a 
                      href={notice.attachmentUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-2.5 hover:text-accent-primary min-w-0 flex-1 mr-6 cursor-pointer"
                      title="View File"
                    >
                      <svg className="shrink-0 text-text-tertiary group-hover:text-accent-primary transition-colors" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                      <span className="text-xs font-semibold truncate break-all">{notice.attachmentName}</span>
                    </a>
                    <a 
                      href={notice.attachmentUrl} 
                      download={notice.attachmentName}
                      className="p-1.5 bg-accent-primary/10 hover:bg-accent-primary/20 text-accent-primary rounded-lg transition-colors shrink-0" 
                      title="Download File"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>
                    </a>
                  </div>
                ) : (
                  <div className="mt-6 flex items-center gap-2 p-3 bg-bg-surface-hover/40 text-text-tertiary rounded-xl border border-border-subtle max-w-full w-fit min-w-0 overflow-hidden opacity-60">
                    <svg className="shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                    <span className="text-xs font-semibold truncate break-all">{notice.attachmentName} (No file)</span>
                  </div>
                )
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
