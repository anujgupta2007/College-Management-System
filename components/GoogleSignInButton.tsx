"use client";

import React, { useState } from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface GoogleSignInButtonProps {
  role?: string;
  onSuccess?: () => void;
  onError?: (errMessage: string) => void;
}

export default function GoogleSignInButton({
  role = "student",
  onSuccess,
  onError,
}: GoogleSignInButtonProps) {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoaded, setIsLoaded] = useState(false);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

  if (!clientId) {
    return (
      <div className="text-xs text-text-tertiary text-center p-3 border border-dashed border-border-subtle rounded-xl">
        Google Login (Set NEXT_PUBLIC_GOOGLE_CLIENT_ID in .env.local)
      </div>
    );
  }

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credential: credentialResponse.credential,
          role,
        }),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch (e) {}

      if (res.ok && data.success) {
        login(data.user.email, data.user.role);
        if (onSuccess) onSuccess();
        router.push("/dashboard");
      } else {
        if (onError) onError(data.message || `Server Error (${res.status}) during Google Auth`);
      }
    } catch (err: any) {
      if (onError) onError(err.message || "Failed to connect to authentication server.");
    }
  };

  return (
    <GoogleOAuthProvider clientId={clientId} onScriptLoadSuccess={() => setIsLoaded(true)}>
      <div className="relative w-full my-3 min-h-[44px] flex justify-center items-center">
        {/* Smooth Skeleton Placeholder while Google SDK loads */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-full animate-pulse px-4 py-2 text-sm text-text-secondary font-medium shadow-sm">
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </div>
        )}

        <div className={`w-full flex justify-center transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => {
              if (onError) onError("Google Sign In was cancelled or failed.");
            }}
            theme="filled_black"
            shape="circle"
            text="continue_with"
            width="100%"
          />
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}
