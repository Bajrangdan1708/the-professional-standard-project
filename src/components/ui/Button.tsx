import React from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#141413] text-[#F8F8F6] border border-[#141413] hover:bg-[#2B2B28] focus-visible:outline-[#1D4ED8]",
  secondary:
    "bg-[#1D4ED8] text-white border border-[#1D4ED8] hover:bg-[#1E40AF] focus-visible:outline-[#141413]",
  outline:
    "bg-white text-[#141413] border border-[#C8C8C0] hover:bg-[#F1F1EC] focus-visible:outline-[#1D4ED8]",
  danger:
    "bg-[#B91C1C] text-white border border-[#B91C1C] hover:bg-[#991B1B] focus-visible:outline-[#141413]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs font-medium",
  md: "px-4 py-2 text-sm font-medium",
  lg: "px-5 py-2.5 text-base font-medium",
};

/**
 * Rectangular action button with explicit variant, size, and loading support.
 */
export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled || isLoading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={[
        "inline-flex items-center justify-center rounded-sm tracking-tight transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {isLoading ? "Processing..." : children}
    </button>
  );
}
