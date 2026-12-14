import React from "react";
import { render, screen } from "@testing-library/react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

describe("SiteHeader and SiteFooter", () => {
  it("renders navigation links and configured domain without any AI attribution tag", () => {
    render(
      <>
        <SiteHeader />
        <SiteFooter />
      </>
    );

    const privacyLinks = screen.getAllByRole("link", {
      name: /Privacy Policy/i,
    });
    expect(privacyLinks).toHaveLength(2);
    privacyLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/privacy");
    });
    expect(
      screen.getByRole("link", { name: /Terms and Conditions/i })
    ).toHaveAttribute("href", "/terms");
    expect(screen.getByText("qa.professionalstandard.dev")).toBeInTheDocument();
    expect(screen.queryByText(/Made with AI/i)).not.toBeInTheDocument();
  });
});
