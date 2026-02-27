"use client";

import { type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

const baseClasses =
  "w-full px-4 py-2.5 rounded-[var(--school-radius-sm)] border border-school-border bg-white text-school-text placeholder:text-school-text-lighter focus:outline-none focus:ring-2 focus:ring-school-primary/40 focus:border-school-primary transition-colors";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-school-text-light">
          {label}
        </label>
      )}
      <input className={`${baseClasses} ${className}`} {...props} />
    </div>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function TextArea({ label, className = "", ...props }: TextAreaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-school-text-light">
          {label}
        </label>
      )}
      <textarea
        className={`${baseClasses} resize-none ${className}`}
        {...props}
      />
    </div>
  );
}
