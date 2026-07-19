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
      <div className="flex flex-wrap gap-2 items-center mt-1.5">
        <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-accent-primary/10 text-accent-primary border border-accent-primary/20">
          {role}
        </span>
        {department && (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-bg-surface-hover text-text-secondary border border-border-subtle">
            {department}
          </span>
        )}
      </div>
    </div>
  );
};

export default UserInfo;
