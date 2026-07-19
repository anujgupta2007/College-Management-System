"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";

export default function Home() {
  const { isLoggedIn } = useAuth();

  const features = [
    { 
      title: "Notices", 
      desc: "Instant updates, zero noise.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-primary mb-4 w-6 h-6"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
      ), 
      link: "/notices" 
    },
    { 
      title: "Events", 
      desc: "RSVP and coordinate easily.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-primary mb-4 w-6 h-6"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
      ), 
      link: "/events" 
    },
    { 
      title: "Complaints", 
      desc: "Track issues to resolution.", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-primary mb-4 w-6 h-6"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z"/></svg>
      ), 
      link: "/complaints" 
    }
  ];

  return (
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-start py-12 sm:py-24 px-4 sm:px-6 bg-bg-base relative overflow-hidden">
      
      {/* Background Decorative Mesh Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-accent-primary/10 to-accent-secondary/10 rounded-full blur-[140px] -z-10 pointer-events-none"></div>

      <div className="text-center z-10 max-w-4xl mx-auto space-y-6 w-full">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-subtle bg-bg-surface/50 backdrop-blur-md text-xs font-bold text-text-secondary uppercase tracking-widest mb-2 shadow-md">
          <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse"></span>
          The Future of Campus Life
        </div>
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.05] text-text-primary break-words">
          Seamlessly manage
          <br className="hidden md:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">
            {" "}every connection.
          </span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed font-medium px-2 pt-2">
          Ditch the Whatsapp group spam. Centralize notices, events, and complaints in one beautiful, high-performance platform.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 w-full max-w-xs sm:max-w-none mx-auto">
          {isLoggedIn ? (
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button className="h-14 px-10 text-base rounded-2xl w-full">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="w-full sm:w-auto">
                <Button className="h-14 px-10 text-base rounded-2xl w-full">
                  Sign In to Portal
                </Button>
              </Link>
              <Link href="/signup" className="w-full sm:w-auto">
                <Button variant="secondary" className="h-14 px-10 text-base rounded-2xl w-full">
                  Request Access
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
      
      {/* Feature Grid Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20 sm:mt-32 z-10 w-full px-2 sm:px-4">
        {features.map((feat, idx) => (
          <Link 
            href={feat.link} 
            key={idx} 
            className="p-8 rounded-[24px] bg-bg-surface border border-border-subtle shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-bg-surface-hover block"
          >
            {feat.icon}
            <h3 className="text-xl font-bold text-text-primary mb-2 mt-1">{feat.title}</h3>
            <p className="text-text-secondary text-sm font-medium leading-relaxed">{feat.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
