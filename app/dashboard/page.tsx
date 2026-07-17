"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useNotice } from "@/context/NoticeContext";
import { useEvent } from "@/context/EventContext";
import { useComplaint } from "@/context/ComplaintContext";
import Button from "@/components/ui/Button";

export default function Dashboard() {
  const { isLoggedIn, user, role, authLoading } = useAuth();
  const { notices } = useNotice();
  const { events } = useEvent();
  const { complaints } = useComplaint();
  const router = useRouter();
  
  const upcomingEvents = events.filter(e => new Date(e.date).getTime() >= Date.now());
  const pendingComplaints = complaints.filter(c => c.status === "Pending");
  const myComplaints = complaints.filter(c => c.userEmail === user);

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, authLoading, router]);

  if (authLoading || !isLoggedIn) {
    return null;
  }

  return (
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-12 bg-zinc-50 dark:bg-black w-full overflow-hidden">
      <div className="w-full max-w-4xl p-4 sm:p-10 bg-white border border-zinc-200 rounded-[24px] sm:rounded-[40px] dark:bg-zinc-950 dark:border-zinc-800 shadow-xl shadow-zinc-200/50 dark:shadow-none min-w-0 overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-10 sm:mb-12 w-full">
          <div className="min-w-0 flex-1 w-full">
            <h1 className="text-3xl sm:text-5xl font-black text-left tracking-tighter mb-2 break-words break-all">
              Welcome, <span className="text-blue-600 dark:text-blue-500">{role === "admin" ? "Admin" : role === "student" ? "Student" : role === "teacher" ? "Teacher" : "Member"}</span>
            </h1>
            <p className="text-zinc-500 font-medium dark:text-zinc-400 break-all break-words max-w-full overflow-hidden">
              Logged in as <span className="font-bold break-all break-words">{user}</span>
            </p>
          </div>
          
          {role === "admin" ? (
            <Button onClick={() => router.push("/create-notice")} className="h-12 px-8 rounded-full shadow-lg shadow-blue-500/20 w-full sm:w-auto shrink-0">
              Create Notice
            </Button>
          ) : (
            <Button onClick={() => router.push("/notices")} variant="secondary" className="h-12 px-8 rounded-full w-full sm:w-auto shrink-0">
              View Notices
            </Button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:grid-cols-1 lg:grid-cols-3 md:gap-8 w-full">
          <div className="group p-4 sm:p-8 bg-zinc-50 rounded-[24px] sm:rounded-[32px] border border-zinc-200 transition-all hover:scale-[1.02] dark:bg-zinc-900 dark:border-zinc-800 cursor-pointer min-w-0 w-full overflow-hidden" onClick={() => router.push("/notices")}>
            <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em] mb-4">Notices</h3>
            <p className="text-3xl sm:text-4xl font-black tracking-tight">{notices.length} Active</p>
          </div>
          <div className="group p-4 sm:p-8 bg-zinc-50 rounded-[24px] sm:rounded-[32px] border border-zinc-200 transition-all hover:scale-[1.02] dark:bg-zinc-900 dark:border-zinc-800 cursor-pointer min-w-0 w-full overflow-hidden" onClick={() => router.push("/events")}>
            <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em] mb-4">Events</h3>
            <p className="text-3xl sm:text-4xl font-black tracking-tight">{upcomingEvents.length} Upcoming</p>
          </div>
          <div className="group p-4 sm:p-8 bg-zinc-50 rounded-[24px] sm:rounded-[32px] border border-zinc-200 transition-all hover:scale-[1.02] dark:bg-zinc-900 dark:border-zinc-800 cursor-pointer min-w-0 w-full overflow-hidden" onClick={() => router.push("/complaints")}>
            <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em] mb-4">Support</h3>
            <p className="text-3xl sm:text-4xl font-black tracking-tight">{role === "admin" ? `${pendingComplaints.length} Pending` : `${myComplaints.length} Tickets`}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
