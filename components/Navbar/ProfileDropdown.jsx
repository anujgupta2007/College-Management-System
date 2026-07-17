"use client";

import React, { useContext } from "react";
import UserInfo from "./UserInfo";
import { UserContext } from "./ProfileAvatar";

const ProfileDropdown = ({ onClose }) => {
  const { handleLogout } = useContext(UserContext);

  const handleLogoutClick = () => {
    handleLogout();
    onClose();
  };

  return (
    <div className="absolute left-0 md:left-auto right-auto md:right-0 mt-2 w-56 rounded-2xl bg-white border border-zinc-200 shadow-xl dark:bg-zinc-950 dark:border-zinc-800 z-50 overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-900 animate-in fade-in slide-in-from-top-2 duration-150">
      {/* User Info Section */}
      <UserInfo />

      {/* Logout Action */}
      <div className="p-1">
        <button
          onClick={handleLogoutClick}
          className="flex items-center w-full px-3 py-2 text-xs font-semibold rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-700 dark:hover:text-red-300 transition-colors cursor-pointer text-left w-full"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileDropdown;
