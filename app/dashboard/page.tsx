"use client";

import { useEffect, useState } from "react";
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const upcomingEvents = events.filter(e => new Date(e.date).getTime() >= Date.now());
  const pendingComplaints = complaints.filter(c => c.status === "Pending");
  const myComplaints = complaints.filter(c => c.userEmail === user);
  const myNotices = notices.filter(n => n.author === user);

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, authLoading, router]);

  if (authLoading || !isLoggedIn) {
    return null;
  }

  return (
    // <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-start px-4 sm:px-8 py-8 sm:py-16 bg-bg-base w-full overflow-hidden relative">
    //   {/* Background Decorative Mesh */}
    //   <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      
    //   <div className="w-full max-w-5xl p-6 sm:p-10 bg-bg-surface border border-border-subtle rounded-[24px] sm:rounded-[32px] shadow-xl min-w-0 overflow-hidden">
    //     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 sm:mb-12 w-full">
    //       <div className="min-w-0 flex-1 w-full">
    //         <h1 className="text-3xl sm:text-5xl font-black text-left tracking-tighter mb-2 text-text-primary break-words">
    //           Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">{role === "admin" ? "Admin" : role === "student" ? "Student" : role === "teacher" ? "Teacher" : "Member"}</span>
    //         </h1>
    //         <p className="text-text-secondary text-sm font-medium break-all break-words max-w-full overflow-hidden">
    //           Logged in as <span className="font-semibold text-text-primary">{user}</span>
    //         </p>
    //       </div>
          
    //       {role === "admin" ? (
    //         <Button onClick={() => router.push("/create-notice")} className="h-12 px-8 rounded-xl shadow-lg w-full sm:w-auto shrink-0">
    //           Create Notice
    //         </Button>
    //       ) : (
    //         <Button onClick={() => router.push("/notices")} variant="secondary" className="h-12 px-8 rounded-xl w-full sm:w-auto shrink-0">
    //           View Notices
    //         </Button>
    //       )}
    //     </div>
        
    //     {/* Stat Cards Grid */}
    //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
    //       {/* Notices card */}
    //       <div 
    //         className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer min-w-0 w-full overflow-hidden flex flex-col justify-between"
    //         onClick={() => router.push("/notices")}
    //       >
    //         <div className="flex justify-between items-center mb-6">
    //           <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Notices</span>
    //           <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl group-hover:scale-110 transition-transform">
    //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
    //           </div>
    //         </div>
    //         <div>
    //           <p className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary">{notices.length}</p>
    //           <p className="text-xs text-text-secondary font-medium mt-1">Active Announcements</p>
    //         </div>
    //       </div>

    //       {/* Events card */}
    //       <div 
    //         className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer min-w-0 w-full overflow-hidden flex flex-col justify-between"
    //         onClick={() => router.push("/events")}
    //       >
    //         <div className="flex justify-between items-center mb-6">
    //           <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Events</span>
    //           <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl group-hover:scale-110 transition-transform">
    //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
    //           </div>
    //         </div>
    //         <div>
    //           <p className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary">{upcomingEvents.length}</p>
    //           <p className="text-xs text-text-secondary font-medium mt-1">Upcoming Events</p>
    //         </div>
    //       </div>

    //       {/* Support card */}
    //       <div 
    //         className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer min-w-0 w-full overflow-hidden flex flex-col justify-between"
    //         onClick={() => router.push("/complaints")}
    //       >
    //         <div className="flex justify-between items-center mb-6">
    //           <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Support</span>
    //           <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl group-hover:scale-110 transition-transform">
    //             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z"/></svg>
    //           </div>
    //         </div>
    //         <div>
    //           <p className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary">
    //             {role === "admin" ? pendingComplaints.length : myComplaints.length}
    //           </p>
    //           <p className="text-xs text-text-secondary font-medium mt-1">
    //             {role === "admin" ? "Pending Complaints" : "Active Tickets"}
    //           </p>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </main>
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-start px-4 sm:px-8 py-8 sm:py-16 bg-bg-base w-full overflow-hidden relative">
      {/* Background Decorative Mesh */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      
      <div className="w-full max-w-5xl p-6 sm:p-10 bg-bg-surface border border-border-subtle rounded-[24px] sm:rounded-[32px] shadow-xl min-w-0 overflow-hidden">
        
        {/* ==================== 1. ADMIN DASHBOARD VIEW ==================== */}
        {role === "admin" && (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 sm:mb-12 w-full">
              <div className="min-w-0 flex-1 w-full">
                <h1 className="text-3xl sm:text-5xl font-black text-left tracking-tighter mb-2 text-text-primary break-words">
                  Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">Admin</span>
                </h1>
                <p className="text-text-secondary text-sm font-medium break-all break-words max-w-full overflow-hidden">
                  System Overview for <span className="font-semibold text-text-primary">{user}</span>
                </p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Button onClick={() => router.push("/create-notice")} className="h-12 px-6 rounded-xl shadow-lg w-full sm:w-auto shrink-0 text-sm">
                  Publish Notice
                </Button>
                <Button onClick={() => router.push("/create-event")} variant="secondary" className="h-12 px-6 rounded-xl w-full sm:w-auto shrink-0 text-sm">
                  Create Event
                </Button>
              </div>
            </div>

            {/* Admin Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/notices")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Notices</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{notices.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Total Announcements</p>
                </div>
              </div>

              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/events")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Events</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{upcomingEvents.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Upcoming Events</p>
                </div>
              </div>

              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/complaints")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Complaints</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{pendingComplaints.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Pending Complaints</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 2. TEACHER DASHBOARD VIEW ==================== */}
        {role === "teacher" && (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 sm:mb-12 w-full">
              <div className="min-w-0 flex-1 w-full">
                <h1 className="text-3xl sm:text-5xl font-black text-left tracking-tighter mb-2 text-text-primary break-words">
                  Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">Teacher</span>
                </h1>
                <p className="text-text-secondary text-sm font-medium break-all break-words max-w-full overflow-hidden">
                  Faculty Account: <span className="font-semibold text-text-primary">{user}</span>
                </p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Button onClick={() => router.push("/create-notice")} className="h-12 px-6 rounded-xl shadow-lg w-full sm:w-auto shrink-0 text-sm">
                  Publish Notice
                </Button>
                <Button onClick={() => router.push("/create-event")} variant="secondary" className="h-12 px-6 rounded-xl w-full sm:w-auto shrink-0 text-sm">
                  Create Event
                </Button>
              </div>
            </div>

            {/* Teacher Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/notices")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">My Notices</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{myNotices.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Shared by Me</p>
                </div>
              </div>

              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/events")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Events</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{upcomingEvents.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Campus Events</p>
                </div>
              </div>

              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/complaints")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Student Complaints</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{pendingComplaints.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Pending Grievances</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. STUDENT DASHBOARD VIEW ==================== */}
        {role === "student" && (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 sm:mb-12 w-full">
              <div className="min-w-0 flex-1 w-full">
                <h1 className="text-3xl sm:text-5xl font-black text-left tracking-tighter mb-2 text-text-primary break-words">
                  Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">Student</span>
                </h1>
                <p className="text-text-secondary text-sm font-medium break-all break-words max-w-full overflow-hidden">
                  Portal for <span className="font-semibold text-text-primary">{user}</span>
                </p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Button onClick={() => router.push("/notices")} className="h-12 px-6 rounded-xl shadow-lg w-full sm:w-auto shrink-0 text-sm">
                  View Notices
                </Button>
                <Button onClick={() => router.push("/create-complaint")} variant="secondary" className="h-12 px-6 rounded-xl w-full sm:w-auto shrink-0 text-sm">
                  Raise Complaint
                </Button>
              </div>
            </div>

            {/* Student Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/notices")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Notices</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{notices.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Campus Updates</p>
                </div>
              </div>

              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/events")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Events</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{upcomingEvents.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Upcoming Events</p>
                </div>
              </div>

              <div className="group p-6 sm:p-8 bg-bg-surface border border-border-subtle rounded-[20px] transition-all duration-300 hover:border-zinc-700 hover:bg-bg-surface-hover cursor-pointer flex flex-col justify-between" onClick={() => router.push("/complaints")}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-widest">My Complaints</span>
                  <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z"/></svg></div>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-text-primary">{myComplaints.length}</p>
                  <p className="text-xs text-text-secondary font-medium mt-1">Tickets Raised</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
