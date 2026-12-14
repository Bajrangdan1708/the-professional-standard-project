import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export function SiteHeader() {
  return (
    <header className="border-b border-[#DEDED8] bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-sm font-semibold tracking-tight text-[#141413]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[#141413] text-xs font-mono text-[#F8F8F6]"
          >
            PS
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 text-xs font-medium text-[#52524D]">
          <Link href="/" className="hover:text-[#141413] transition-colors">
            Test Bench
          </Link>
          <Link href="/privacy" className="hover:text-[#141413] transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[#141413] transition-colors">
            Terms
          </Link>
          <span className="hidden sm:inline-block border border-[#DEDED8] bg-[#F8F8F6] px-2 py-1 font-mono text-[11px] text-[#3A3A36] rounded-sm">
            {siteConfig.domain}
          </span>
        </nav>
      </div>
    </header>
  );
}
