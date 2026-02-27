"use client";

import { type ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-school-primary text-white hover:bg-school-primary-hover shadow-md hover:shadow-lg border-b-4 border-amber-600 hover:border-amber-700 active:border-b-0 active:mt-1",
  secondary:
    "bg-school-secondary text-white hover:bg-school-secondary-hover shadow-md hover:shadow-lg border-b-4 border-emerald-600 hover:border-emerald-700 active:border-b-0 active:mt-1",
  accent:
    "bg-school-accent text-white hover:bg-school-accent-hover shadow-md hover:shadow-lg border-b-4 border-pink-500 hover:border-pink-600 active:border-b-0 active:mt-1",
  ghost:
    "bg-transparent text-school-text hover:bg-school-border/50 border border-school-border",
  danger:
    "bg-school-danger text-white hover:bg-red-600 shadow-md border-b-4 border-red-700 active:border-b-0 active:mt-1",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2.5 text-base",
  lg: "px-8 py-3 text-lg",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold rounded-full
        transition-all duration-150 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:mt-0 disabled:active:border-b-4
        ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
