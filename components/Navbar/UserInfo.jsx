"use client";

import React, { useContext } from "react";
import { UserContext } from "./ProfileAvatar";

const UserInfo = () => {
  const { userData, loading } = useContext(UserContext);

  if (loading) {
    return (
      <div className="flex flex-col gap-1 p-3 animate-pulse">
        <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
        <div className="h-3 w-32 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
      </div>
    );
  }

  if (!userData) return null;

  const { name, email, role, department } = userData;

  return (
    <div className="flex flex-col gap-1.5 p-3">
      <div className="font-bold text-sm text-zinc-900 dark:text-zinc-100 tracking-tight">
        {name}
      </div>
      <div className="text-xs text-zinc-500 dark:text-zinc-400 break-all">
        {email}
      </div>
      <div className="flex flex-wrap gap-2 items-center mt-1">
        <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
          {role}
        </span>
        {department && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700/50">
            {department}
          </span>
        )}
      </div>
    </div>
  );
};

export default UserInfo;
