import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  helperText?: string;
  error?: string;
}

/**
 * Accessible form input with associated label, helper description, and error state.
 */
export function Input({
  label,
  id,
  helperText,
  error,
  className = "",
  ...rest
}: InputProps) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wide text-[#262624]"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={[
          "w-full rounded-sm border bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#787871]",
          "focus:outline-2 focus:outline-offset-0 focus:outline-[#1D4ED8]",
          "disabled:cursor-not-allowed disabled:bg-[#F3F3EF] disabled:text-[#787871]",
          error ? "border-[#B91C1C]" : "border-[#C8C8C0]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...rest}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-[#B91C1C]">
          {error}
        </p>
      ) : null}
      {helperText ? (
        <p id={helperId} className="text-xs text-[#52524D]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
