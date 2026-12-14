import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} at ${siteConfig.domain}.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-8 border-b border-[#DEDED8] pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-[#52524D]">
          Legal Documentation
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#141413]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#52524D]">
          Effective Date: {siteConfig.legalEffectiveDate} | Domain:{" "}
          {siteConfig.domain}
        </p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-[#262624]">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            1. Scope of This Policy
          </h2>
          <p>
            This Privacy Policy describes how {siteConfig.name} (operated at{" "}
            {siteConfig.domain}) handles information when you access this web
            application and its component verification routes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            2. Information Handling and Client State
          </h2>
          <p>
            Interactive controls on this site, including counter increments and
            form field entries, execute locally in your browser session. We do not
            require account registration, and we do not collect personal
            profiles, advertising identifiers, or behavioral tracking cookies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            3. Server and Network Requests
          </h2>
          <p>
            When you trigger an API status check, your browser sends a standard
            HTTP request to the application endpoint. Hosting infrastructure may
            temporarily process standard request metadata such as IP address,
            request timestamp, and user agent in server access logs strictly for
            operational reliability and security diagnostics.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            4. Third-Party Data Sharing
          </h2>
          <p>
            We do not sell, rent, or trade user data to third parties. External
            analytics scripts and third-party ad trackers are not loaded on this
            domain.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            5. Contact Information
          </h2>
          <p>
            Questions regarding this Privacy Policy may be directed to{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-[#1D4ED8] underline underline-offset-4"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </section>
      </div>

      <div className="mt-10 border-t border-[#DEDED8] pt-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#1D4ED8] hover:underline underline-offset-4"
        >
          Return to Test Bench
        </Link>
      </div>
    </div>
  );
}
