import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { CounterForm } from "@/components/CounterForm";
import { ServiceStatusPanel } from "@/components/ServiceStatusPanel";
import { siteConfig } from "@/lib/siteConfig";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <section className="border border-[#DEDED8] bg-white p-6 sm:p-8 rounded-sm">
        <p className="font-mono text-xs uppercase tracking-wider text-[#52524D]">
          Track A: Frontend QA Automation
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
          Component Verification &amp; Test Bench
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52524D]">
          This workspace houses isolated UI primitives, interactive form state
          controls, and an asynchronous fetch panel audited with Jest, React
          Testing Library, and jsdom.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/privacy"
            className="inline-flex items-center justify-center rounded-sm border border-[#141413] bg-[#141413] px-4 py-2 text-sm font-medium text-[#F8F8F6] hover:bg-[#2B2B28] transition-colors"
          >
            Read Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="inline-flex items-center justify-center rounded-sm border border-[#C8C8C0] bg-white px-4 py-2 text-sm font-medium text-[#141413] hover:bg-[#F1F1EC] transition-colors"
          >
            Read Terms and Conditions
          </Link>
        </div>
      </section>

      <section aria-labelledby="primitives-heading" className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#DEDED8] pb-2">
          <h2
            id="primitives-heading"
            className="text-sm font-semibold uppercase tracking-wider text-[#141413]"
          >
            Phase 1: Isolated UI Primitives
          </h2>
          <span className="font-mono text-xs text-[#52524D]">
            Button / Card / Input
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Button Component"
            subtitle="Rectangular action controls without pill radii."
            tag="UI"
            footer="src/components/ui/Button.tsx"
          >
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" size="sm">
                Primary
              </Button>
              <Button variant="secondary" size="sm">
                Secondary
              </Button>
              <Button variant="outline" size="sm">
                Outline
              </Button>
              <Button variant="danger" size="sm">
                Danger
              </Button>
            </div>
          </Card>

          <Card
            title="Card Component"
            subtitle="Structured container with header, body, and footer slots."
            tag="UI"
            footer="src/components/ui/Card.tsx"
          >
            <p className="text-sm text-[#52524D]">
              Renders semantic section landmarks, title payloads, optional
              subtitles, and rectangular metadata tags.
            </p>
          </Card>

          <Card
            title="Input Component"
            subtitle="Accessible labeled field with validation feedback."
            tag="UI"
            footer="src/components/ui/Input.tsx"
          >
            <Input
              id="preview-domain-input"
              label="Configured Domain"
              defaultValue={siteConfig.domain}
              readOnly
              helperText="Bound via NEXT_PUBLIC_SITE_DOMAIN"
            />
          </Card>
        </div>
      </section>

      <section aria-labelledby="audits-heading" className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#DEDED8] pb-2">
          <h2
            id="audits-heading"
            className="text-sm font-semibold uppercase tracking-wider text-[#141413]"
          >
            Phase 2 &amp; Phase 3: Interaction and Async Network Modules
          </h2>
          <span className="font-mono text-xs text-[#52524D]">
            DOM State &amp; Fetch
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <CounterForm />
          <ServiceStatusPanel />
        </div>
      </section>

      <section aria-labelledby="readiness-heading" className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#DEDED8] pb-2">
          <h2
            id="readiness-heading"
            className="text-sm font-semibold uppercase tracking-wider text-[#141413]"
          >
            Production Configuration Checklist
          </h2>
          <span className="font-mono text-xs text-[#52524D]">
            Launch Prerequisites
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-[#DEDED8] bg-white p-4 rounded-sm">
            <p className="font-mono text-[11px] uppercase text-[#52524D]">
              Custom Domain
            </p>
            <p className="mt-1 text-sm font-semibold text-[#141413]">
              {siteConfig.domain}
            </p>
          </div>
          <div className="border border-[#DEDED8] bg-white p-4 rounded-sm">
            <p className="font-mono text-[11px] uppercase text-[#52524D]">
              Site Favicon
            </p>
            <p className="mt-1 text-sm font-semibold text-[#141413]">
              /icon.svg configured
            </p>
          </div>
          <div className="border border-[#DEDED8] bg-white p-4 rounded-sm">
            <p className="font-mono text-[11px] uppercase text-[#52524D]">
              Legal Pages
            </p>
            <p className="mt-1 text-sm font-semibold text-[#141413]">
              /privacy and /terms active
            </p>
          </div>
          <div className="border border-[#DEDED8] bg-white p-4 rounded-sm">
            <p className="font-mono text-[11px] uppercase text-[#52524D]">
              Attribution Tag
            </p>
            <p className="mt-1 text-sm font-semibold text-[#141413]">
              No AI badge rendered
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
