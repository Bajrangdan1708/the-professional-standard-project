import React from "react";

export interface CardProps {
  title: string;
  subtitle?: string;
  tag?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Structured surface container for presenting component audits and documentation blocks.
 */
export function Card({
  title,
  subtitle,
  tag,
  footer,
  children,
  className = "",
}: CardProps) {
  return (
    <section
      aria-label={title}
      className={[
        "border border-[#DEDED8] bg-white rounded-sm flex flex-col justify-between",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#EEEEEA] pb-3.5 mb-4">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-[#141413]">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-sm text-[#52524D] leading-snug">
                {subtitle}
              </p>
            ) : null}
          </div>
          {tag ? (
            <span className="shrink-0 border border-[#D4D4CC] bg-[#F8F8F6] px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider text-[#3A3A36] rounded-sm">
              {tag}
            </span>
          ) : null}
        </div>
        <div className="text-sm text-[#262624] leading-relaxed">{children}</div>
      </div>
      {footer ? (
        <div className="border-t border-[#EEEEEA] bg-[#FAFAF8] px-5 py-3 sm:px-6 text-xs text-[#52524D]">
          {footer}
        </div>
      ) : null}
    </section>
  );
}
