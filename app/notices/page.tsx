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
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12 mt-4 sm:mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Notices</h1>
        {role === "admin" && (
          <Button onClick={() => router.push("/create-notice")} className="rounded-full shadow-lg shadow-blue-500/20 w-full sm:w-auto">
            + New Notice
          </Button>
        )}
      </div>

      <div className="grid gap-6">
        {notices.length === 0 ? (
          <div className="p-10 text-center text-zinc-500 bg-zinc-50 rounded-[24px] sm:rounded-[32px] border border-zinc-200 dark:bg-zinc-900/50 dark:border-zinc-800 dark:text-zinc-400">
            No notices published yet.
          </div>
        ) : (
          notices.map((notice) => (
            <div key={notice.id} className="p-4 sm:p-8 bg-white border border-zinc-200 rounded-[24px] sm:rounded-[32px] transition-all hover:shadow-xl hover:shadow-zinc-200/50 dark:bg-zinc-950 dark:border-zinc-800 dark:hover:shadow-none dark:hover:border-zinc-700 min-w-0 w-full overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 text-zinc-900 dark:text-zinc-50 break-words break-all">
                    {notice.title}
                  </h2>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold text-zinc-400 uppercase tracking-wider min-w-0 w-full">
                    <span className="break-all">By {notice.author}</span>
                    <span>•</span>
                    <span>{mounted ? new Date(notice.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : ""}</span>
                  </div>
                </div>
                {role === "admin" && (
                  <button 
                    onClick={() => deleteNotice(notice.id)}
                    className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-full dark:bg-red-500/10 dark:hover:bg-red-500/20 transition-colors shrink-0 ml-3"
                    title="Delete Notice"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                  </button>
                )}
              </div>
              
              <p className="text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed whitespace-pre-wrap break-words break-all text-sm sm:text-base w-full max-w-full">
                {notice.content}
              </p>

              {notice.attachmentName && (
                notice.attachmentUrl ? (
                  <div className="mt-6 flex items-center justify-between p-3 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30 max-w-md w-full sm:w-fit min-w-0 transition-colors overflow-hidden">
                    <a 
                      href={notice.attachmentUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-2 hover:underline min-w-0 flex-1 mr-4 cursor-pointer"
                      title="View File"
                    >
                      <svg className="shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                      <span className="text-sm font-semibold truncate break-all">{notice.attachmentName}</span>
                    </a>
                    <a 
                      href={notice.attachmentUrl} 
                      download={notice.attachmentName}
                      className="p-1.5 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/40 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 rounded-lg transition-colors shrink-0" 
                      title="Download File"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>
                    </a>
                  </div>
                ) : (
                  <div className="mt-6 flex items-center gap-2 p-3 bg-zinc-50 text-zinc-600 rounded-xl border border-zinc-200 dark:bg-zinc-900/20 dark:text-zinc-400 dark:border-zinc-800/30 max-w-full w-fit min-w-0 overflow-hidden opacity-60">
                    <svg className="shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                    <span className="text-sm font-semibold truncate break-all">{notice.attachmentName} (No file)</span>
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
