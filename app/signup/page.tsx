"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import { signupZodSchema, validateRollNumber } from "@/lib/validation";
// import GoogleSignInButton from "@/components/GoogleSignInButton";

const branchOptions = [
  { value: "", label: "Select your branch" },
  { value: "computer-science", label: "Computer Science Engineering" },
  { value: "information-technology", label: "Information Technology" },
  { value: "electronics", label: "Electronics & Communication" },
  { value: "mechanical", label: "Mechanical Engineering" },
  { value: "civil", label: "Civil Engineering" },
  { value: "other", label: "Other" }
];

const designationOptions = [
  { value: "", label: "Select your designation" },
  { value: "assistant-professor", label: "Assistant Professor" },
  { value: "associate-professor", label: "Associate Professor" },
  { value: "professor", label: "Professor" },
  { value: "lecturer", label: "Lecturer" },
  { value: "hod", label: "Head of Department (HOD)" },
  { value: "other", label: "Other" }
];

const departmentOptions = [
  { value: "", label: "Select department" },
  { value: "computer-science", label: "Computer Science" },
  { value: "information-technology", label: "Information Technology" },
  { value: "electronics", label: "Electronics & Communication" },
  { value: "mechanical", label: "Mechanical Engineering" },
  { value: "civil", label: "Civil Engineering" },
  { value: "applied-sciences", label: "Applied Sciences & Humanities" },
  { value: "other", label: "Other" }
];

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "teacher" | "">("");
  
  // Role specific states
  const [studentId, setStudentId] = useState("");
  const [branch, setBranch] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");

  // OTP States
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [otpSuccessMsg, setOtpSuccessMsg] = useState("");
  const [timer, setTimer] = useState(0);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    role?: string;
    studentId?: string;
    branch?: string;
    department?: string;
    designation?: string;
    otp?: string;
    general?: string;
  }>({});
  
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Timer countdown for Resend OTP
  useEffect(() => {
    let interval: any = null;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Step 1: Send OTP to Email
  const handleSendOtp = async () => {
    setErrors({});
    setOtpSuccessMsg("");

    const result = signupZodSchema.safeParse({ name, email, password, role });

    if (!result.success) {
      const formattedErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: formattedErrors.name?.[0],
        email: formattedErrors.email?.[0],
        password: formattedErrors.password?.[0],
        role: formattedErrors.role?.[0],
      });
      return;
    }

    // Role specific validation check before sending OTP
    if (role === "student") {
      const rollError = validateRollNumber(studentId);
      if (rollError) {
        setErrors(prev => ({ ...prev, studentId: rollError }));
        return;
      }
      if (!branch) {
        setErrors(prev => ({ ...prev, branch: "Branch is required" }));
        return;
      }
    } else if (role === "teacher") {
      if (!department) {
        setErrors(prev => ({ ...prev, department: "Department is required" }));
        return;
      }
      if (!designation) {
        setErrors(prev => ({ ...prev, designation: "Designation is required" }));
        return;
      }
    }

    setIsSendingOtp(true);

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setOtpSent(true);
        setOtpSuccessMsg("6-digit OTP code has been sent to your email!");
        setTimer(60); // 60s countdown for resend
      } else {
        setErrors({ general: data.message || "Failed to send OTP email." });
      }
    } catch (err) {
      setErrors({ general: "Failed to connect to the server." });
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Step 2: Final Verification & Signup Submit
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = signupZodSchema.safeParse({ name, email, password, role });
    if (!result.success) {
      const formattedErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: formattedErrors.name?.[0],
        email: formattedErrors.email?.[0],
        password: formattedErrors.password?.[0],
        role: formattedErrors.role?.[0],
      });
      return;
    }

    if (!otp || otp.length < 6) {
      setErrors({ otp: "Please enter the valid 6-digit OTP" });
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        name,
        email,
        password,
        role,
        otp,
        ...(role === "student" && { studentId, branch }),
        ...(role === "teacher" && { department, designation })
      };

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        setErrors({ general: data.message || "Failed to sign up" });
      }
    } catch (error) {
      setErrors({ general: "Failed to connect to the server." });
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    { 
      id: "student", 
      label: "Student", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
      ), 
      desc: "Access courses & events" 
    },
    { 
      id: "teacher", 
      label: "Teacher", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
      ), 
      desc: "Manage classes & notices" 
    }
  ] as const;

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-bg-base relative overflow-hidden py-12">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-40 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-accent-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent-secondary/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-xl z-10 transition-all duration-500">
        <div className="bg-bg-surface border border-border-subtle p-8 md:p-10 rounded-[32px] shadow-2xl transition-all">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black text-text-primary tracking-tighter mb-2">Create Account</h2>
            <p className="text-text-secondary font-medium">Join our college management portal</p>
          </div>
          
          {errors.general && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-rejected-text bg-status-rejected-bg border border-status-rejected-border rounded-2xl">
              {errors.general}
            </div>
          )}

          {otpSuccessMsg && (
            <div className="mb-6 p-4 text-sm font-semibold text-status-approved-text bg-status-approved-bg border border-status-approved-border rounded-2xl">
              {otpSuccessMsg}
            </div>
          )}

          <form className="space-y-8" onSubmit={handleSignup}>
            {/* Visual Role Selector */}
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary ml-1">
                Select Your Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    disabled={otpSent}
                    className={`flex flex-col items-center justify-center p-5 rounded-2xl border transition-all duration-300 group relative ${
                      role === r.id
                        ? "bg-accent-primary/10 border-accent-primary text-accent-primary shadow-[0_0_20px_rgba(99,102,241,0.15)] scale-105"
                        : "bg-bg-surface border-border-subtle text-text-secondary hover:border-zinc-700 hover:bg-bg-surface-hover"
                    } ${otpSent ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    {role === r.id && (
                      <div className="absolute top-2 right-2 bg-accent-primary text-white p-0.5 rounded-full animate-in zoom-in-50 duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                    )}
                    <span className={`mb-2.5 transition-transform duration-300 group-hover:scale-110 ${role === r.id ? "scale-110 text-accent-primary" : "text-text-tertiary group-hover:text-text-secondary"}`}>
                      {r.icon}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider">{r.label}</span>
                  </button>
                ))}
              </div>
              {errors.role && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-status-rejected-text mt-1.5 ml-1">
                  {errors.role}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Saurabh Jaiswal"
                disabled={otpSent}
                error={errors.name}
              />

              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@college.edu"
                disabled={otpSent}
                error={errors.email}
              />
            </div>

            <div className="grid grid-cols-1 gap-5">
              {/* Conditional UI for Student */}
              {role === "student" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-6 bg-accent-primary/5 rounded-2xl border border-accent-primary/20 animate-in fade-in zoom-in-95 duration-300">
                  <div>
                    <Input
                      label="Student Roll No."
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="Ex. 2021CS101"
                      disabled={otpSent}
                      error={errors.studentId}
                    />
                    <p className="text-[11px] text-text-tertiary mt-1.5 ml-1 font-medium">
                      Must be 5–15 characters (letters & numbers only, no spaces or special characters).
                    </p>
                  </div>

                  <Select
                    label="Branch / Discipline"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    options={branchOptions} 
                    disabled={otpSent}
                    error={errors.branch}
                  />
                </div>
              )}

              {/* Conditional UI for Teacher */}
              {role === "teacher" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-6 bg-accent-secondary/5 rounded-2xl border border-accent-secondary/20 animate-in fade-in zoom-in-95 duration-300">
                  <Select
                    label="Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    options={departmentOptions} 
                    disabled={otpSent}
                    error={errors.department}
                  />
                  <Select
                    label="Designation"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    options={designationOptions}
                    disabled={otpSent}
                    error={errors.designation}
                  />
                </div>
              )}

              <div>
                <Input
                  label="Secure Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Choose a strong password"
                  disabled={otpSent}
                  error={errors.password}
                />
                <p className="text-[11px] text-text-tertiary mt-1 ml-1 font-medium">
                  Must be 8+ characters with uppercase (A-Z), lowercase (a-z), number (0-9), special char (@#$%^&*!?), and no spaces.
                </p>
              </div>

              {/* OTP Field - Appears when OTP is Sent */}
              {otpSent && (
                <div className="space-y-2 p-5 bg-accent-primary/10 rounded-2xl border border-accent-primary/30 animate-in fade-in zoom-in-95 duration-300">
                  <Input
                    label="Enter 6-Digit Email OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="e.g. 482910"
                    maxLength={6}
                    error={errors.otp}
                  />
                  <div className="flex justify-between items-center pt-2">
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="text-xs text-text-secondary hover:text-text-primary underline font-medium"
                    >
                      Edit Info
                    </button>

                    <button
                      type="button"
                      disabled={timer > 0 || isSendingOtp}
                      onClick={handleSendOtp}
                      className="text-xs text-accent-primary font-bold hover:underline disabled:opacity-50 disabled:no-underline"
                    >
                      {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Dynamic Button Action */}
            {!otpSent ? (
              <Button
                type="button"
                onClick={handleSendOtp}
                className="w-full h-14 text-base mt-4"
                disabled={isSendingOtp}
              >
                {isSendingOtp ? (
                  <span className="flex items-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Verification OTP...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send Verification OTP
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </span>
                )}
              </Button>
            ) : (
              <Button type="submit" className="w-full h-14 text-base mt-4" disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying & Registering...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Verify & Complete Registration
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </span>
                )}
              </Button>
            )}

            {/* {!otpSent && (
              <>
                <div className="relative my-4 flex items-center justify-center">
                  <div className="border-t border-border-subtle w-full"></div>
                  <span className="bg-bg-surface px-3 text-xs text-text-tertiary uppercase font-bold absolute">OR</span>
                </div>

                <GoogleSignInButton role={role} onError={(msg) => setErrors({ general: msg })} />
              </>
            )} */}

            <div className="text-center pt-4">
              <p className="text-sm text-text-secondary font-medium">
                Already part of the system?{" "}
                <Link href="/login" className="text-accent-primary font-bold hover:underline hover:text-indigo-400 transition-colors">
                  Sign in here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
