"use client";

import React, { createContext, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ProfileDropdown from "./ProfileDropdown";

export const UserContext = createContext({
  userData: null,
  loading: true,
  handleLogout: () => {},
});

const ProfileAvatar = () => {
  const router = useRouter();
  const { isLoggedIn, user, logout: storeLogout } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    let active = true;
    const fetchUserData = async () => {
      if (!isLoggedIn) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (active && data.success) {
            setUserData(data.user);
          }
        }
      } catch (err) {
        // Handle error silently
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchUserData();
    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    await storeLogout();
    setUserData(null);
    router.push("/login");
    setIsOpen(false);
  };

  const name = userData?.name || user || "";
  const firstLetter = name ? name.charAt(0).toUpperCase() : "?";
  const hasImage = !!(userData?.profileImage || userData?.image);
  const imageUrl = userData?.profileImage || userData?.image;

  return (
    <UserContext.Provider value={{ userData, loading, handleLogout }}>
      <div className="relative inline-block text-left" ref={containerRef}>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary border border-border-subtle shadow-md cursor-pointer hover:scale-[1.06] transition-all duration-200 select-none overflow-hidden ring-2 ring-accent-primary/20"
          aria-haspopup="true"
          aria-expanded={isOpen}
        >
          {hasImage ? (
            <img
              src={imageUrl}
              alt={name || "Profile"}
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            <span className="font-bold text-sm text-text-primary">
              {firstLetter}
            </span>
          )}
        </div>

        {isOpen && <ProfileDropdown onClose={() => setIsOpen(false)} />}
      </div>
    </UserContext.Provider>
  );
};

export default ProfileAvatar;
