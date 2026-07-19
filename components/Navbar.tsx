"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

import ProfileAvatar from "./Navbar/ProfileAvatar";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/notices", label: "Notices" },
    { href: "/events", label: "Events" },
    { href: "/complaints", label: "Complaints" },
  ];

  return (
    <nav className="sticky top-0 z-50 px-6 sm:px-12 py-4 bg-bg-base/80 backdrop-blur-xl border-b border-border-subtle">
      {/* Top Header Row (Logo, Desktop Links, and Hamburger Button) */}
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity">
            CMS
          </Link>
          
          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 font-medium text-sm items-center">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1.5 transition-colors font-semibold tracking-tight text-sm ${
                    isActive ? "text-accent-primary" : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-[-16px] left-0 right-0 h-[2.5px] bg-accent-primary rounded-full animate-in fade-in zoom-in-50 duration-200" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop Auth Section */}
        <div className="hidden md:flex items-center gap-4">
          {mounted && isLoggedIn ? (
            <ProfileAvatar />
          ) : (
            <Link href="/login" className="text-sm font-bold bg-bg-surface hover:bg-bg-surface-hover border border-border-subtle text-text-primary px-4 py-2 rounded-xl transition-all active:scale-95">
              Login
            </Link>
          )}
        </div>

        {/* Hamburger Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="block md:hidden text-text-secondary hover:text-text-primary focus:outline-none transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-2 mt-4 pt-4 border-t border-border-subtle animate-in slide-in-from-top duration-200">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                  isActive 
                    ? "bg-accent-primary/10 text-accent-primary" 
                    : "text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          
          <div className="border-t border-border-subtle mt-2 pt-4 px-4 flex items-center justify-between">
            {mounted && isLoggedIn ? (
              <ProfileAvatar />
            ) : (
              <Link href="/login" onClick={() => setIsOpen(false)} className="text-sm font-bold text-accent-primary hover:underline">
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
