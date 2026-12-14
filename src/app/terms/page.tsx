import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${siteConfig.name} at ${siteConfig.domain}.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-8 border-b border-[#DEDED8] pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-[#52524D]">
          Legal Documentation
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#141413]">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-sm text-[#52524D]">
          Effective Date: {siteConfig.legalEffectiveDate} | Domain:{" "}
          {siteConfig.domain}
        </p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-[#262624]">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using {siteConfig.name} at {siteConfig.domain}, you
            agree to be bound by these Terms and Conditions. If you do not agree
            with any part of these terms, discontinue use of this application.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            2. Permitted Use
          </h2>
          <p>
            This application is provided as an engineering quality assurance and
            component verification environment. You agree not to misuse API
            endpoints, attempt unauthorized access to underlying infrastructure,
            or disrupt service availability through automated load abuse.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            3. Intellectual Property
          </h2>
          <p>
            Source code, interface layouts, test specifications, and written
            documentation published on {siteConfig.domain} remain the property
            of Professional Standard Engineering unless explicitly licensed
            otherwise in the project repository.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            4. Disclaimer of Warranties
          </h2>
          <p>
            This software and its verification tools are provided on an as-is
            and as-available basis without warranties of any kind, whether
            express or implied, including implied warranties of merchantability,
            fitness for a particular purpose, or non-infringement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            5. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by applicable law, Professional
            Standard Engineering shall not be liable for any indirect,
            incidental, consequential, or special damages arising from your use
            of or inability to use this application.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[#141413]">
            6. Contact
          </h2>
          <p>
            Direct legal or compliance inquiries to{" "}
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
