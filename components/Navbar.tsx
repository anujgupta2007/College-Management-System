"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import ProfileAvatar from "./Navbar/ProfileAvatar";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
    setIsOpen(false);
  };

  return (

        <nav className="sticky top-0 z-50 px-4 sm:px-8 py-4 bg-white/80 backdrop-blur-md border-b border-zinc-200 dark:bg-black/80 dark:border-zinc-800">
      {/* Top Header Row (Logo, Desktop Links, and Hamburger Button) */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-black tracking-tighter">CMS</div>
          
          {/* Desktop Links (Mobile par hide kiya 'hidden', laptop par show kiya 'md:flex') */}
          <div className="hidden md:flex gap-6 font-medium text-sm text-gray-600 dark:text-gray-400">
            <Link href="/" className="hover:text-blue-500 transition-colors">Home</Link>
            <Link href="/dashboard" className="hover:text-blue-500 transition-colors">Dashboard</Link>
            <Link href="/notices" className="hover:text-blue-500 transition-colors">Notices</Link>
            <Link href="/events" className="hover:text-blue-500 transition-colors">Events</Link>
            <Link href="/complaints" className="hover:text-blue-500 transition-colors">Complaints</Link>
          </div>
        </div>

        {/* Desktop Auth Section (Mobile par hide kiya 'hidden', laptop par show kiya 'md:flex') */}
        <div className="hidden md:flex items-center gap-4">
          {mounted && isLoggedIn ? (
            <ProfileAvatar />
          ) : (
            <Link href="/login" className="text-sm font-semibold text-black dark:text-white hover:text-blue-500 transition-colors">
              Login
            </Link>
          )}
        </div>

        {/* Hamburger Menu Button (Sirf mobile par show hoga 'block md:hidden') */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="block md:hidden text-gray-600 dark:text-gray-400 hover:text-blue-500 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu (Sirf tabhi dikhega jab toggle open ho) */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-900 animate-in slide-in-from-top duration-200">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-500">Home</Link>
          <Link href="/dashboard" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-500">Dashboard</Link>
          <Link href="/notices" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-500">Notices</Link>
          <Link href="/events" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-500">Events</Link>
          <Link href="/complaints" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-500">Complaints</Link>
          
          <div className="border-t border-zinc-100 dark:border-zinc-900 pt-4 flex items-center justify-between">
            {mounted && isLoggedIn ? (
              <ProfileAvatar />
            ) : (
              <Link href="/login" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-black dark:text-white hover:text-blue-500">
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
