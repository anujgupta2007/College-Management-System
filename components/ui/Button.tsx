import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = "primary", children, className = "", ...props }) => {
  const variants = {
    primary: "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/10 hover:shadow-accent-primary/25 hover:brightness-110 active:scale-[0.98] border border-transparent",
    secondary: "bg-bg-surface hover:bg-bg-surface-hover border border-border-subtle text-text-primary active:bg-bg-surface-active",
    danger: "bg-status-rejected-bg text-status-rejected-text border border-status-rejected-border hover:bg-red-500/10 active:bg-red-500/20 shadow-lg shadow-status-rejected-text/5",
  };

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold tracking-tight transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
