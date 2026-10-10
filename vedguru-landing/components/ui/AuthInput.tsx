"use client";

import { type InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type AuthInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
};

const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="font-body text-sm font-semibold"
          style={{ color: "var(--text-mid)" }}
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full px-4 py-3 rounded-xl font-body text-sm outline-none transition-all duration-200",
            className
          )}
          style={{
            background: "#fff",
            border: `1.5px solid ${error ? "#DC2626" : "var(--border-gold)"}`,
            color: "var(--text-dark)",
            fontFamily: "var(--font-body)",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = error
              ? "#DC2626"
              : "var(--saffron)";
            e.currentTarget.style.boxShadow = error
              ? "0 0 0 3px rgba(220,38,38,0.1)"
              : "0 0 0 3px rgba(232,100,12,0.1)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error
              ? "#DC2626"
              : "var(--border-gold)";
            e.currentTarget.style.boxShadow = "none";
          }}
          {...props}
        />
        {hint && !error && (
          <p
            className="font-body text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            {hint}
          </p>
        )}
        {error && (
          <p className="font-body text-xs" style={{ color: "#DC2626" }}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

AuthInput.displayName = "AuthInput";
export default AuthInput;
