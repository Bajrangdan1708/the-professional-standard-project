import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/siteConfig";

export async function GET() {
  return NextResponse.json({
    service: siteConfig.domain,
    checks: [
      {
        id: "ui-primitives",
        module: "UI Primitives (Button, Card, Input)",
        state: "operational",
        environment: "jsdom + react-19",
      },
      {
        id: "interaction-suite",
        module: "Counter & Controlled Form State",
        state: "operational",
        environment: "user-event",
      },
      {
        id: "legal-routes",
        module: "Privacy Policy & Terms Routes",
        state: "operational",
        environment: "next-app-router",
      },
    ],
  });
}
