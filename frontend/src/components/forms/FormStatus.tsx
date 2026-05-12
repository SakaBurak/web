"use client";

import { CheckCircle2, AlertCircle } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/cn";

interface FormStatusProps {
  state: "idle" | "submitting" | "success" | "error";
  successMessage?: string;
  errorMessage?: string;
  className?: string;
}

export function FormStatus({ state, successMessage, errorMessage, className }: FormStatusProps) {
  if (state === "idle" || state === "submitting") return null;

  const isSuccess = state === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-start gap-3 rounded-md border px-4 py-3 text-sm",
        isSuccess
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
          : "border-red-500/30 bg-red-500/10 text-red-200",
        className,
      )}
    >
      {isSuccess ? (
        <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" />
      ) : (
        <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
      )}
      <span>{isSuccess ? successMessage : errorMessage}</span>
    </div>
  );
}
