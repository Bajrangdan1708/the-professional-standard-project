import React from "react";
import { render, screen } from "@testing-library/react";
import { Card } from "@/components/ui/Card";

describe("Card component", () => {
  it("mounts without crashing and renders title and body text payloads", () => {
    render(
      <Card title="Build Verification">
        <p>All TypeScript checks passed.</p>
      </Card>
    );

    expect(
      screen.getByRole("region", { name: "Build Verification" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Build Verification" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("All TypeScript checks passed.")
    ).toBeInTheDocument();
  });

  it("renders optional subtitle, tag, and footer payloads when provided", () => {
    render(
      <Card
        title="Coverage Gate"
        subtitle="Minimum 70 percent threshold enforced."
        tag="P2"
        footer="jest.config.ts"
      >
        <span>Coverage report summary</span>
      </Card>
    );

    expect(
      screen.getByText("Minimum 70 percent threshold enforced.")
    ).toBeInTheDocument();
    expect(screen.getByText("P2")).toBeInTheDocument();
    expect(screen.getByText("jest.config.ts")).toBeInTheDocument();
    expect(screen.getByText("Coverage report summary")).toBeInTheDocument();
  });
});
