import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#DEDED8] bg-white mt-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 text-xs text-[#52524D]">
        <div className="flex flex-col gap-1">
          <p className="font-medium text-[#141413]">
            {siteConfig.name} ({siteConfig.domain})
          </p>
          <p>
            Copyright 2026 Professional Standard Engineering. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="/privacy"
            className="hover:text-[#141413] underline underline-offset-4 transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="hover:text-[#141413] underline underline-offset-4 transition-colors"
          >
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
