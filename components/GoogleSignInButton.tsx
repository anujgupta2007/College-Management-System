"use client";

import React from "react";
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

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

  if (!clientId) {
    return (
      <div className="text-xs text-text-tertiary text-center p-2 border border-dashed border-border-subtle rounded-xl">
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
    <GoogleOAuthProvider clientId={clientId}>
      <div className="flex justify-center w-full my-3">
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
    </GoogleOAuthProvider>
  );
}
