import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "@/components/ui/Input";

describe("Input component", () => {
  it("mounts without crashing and associates label with input element", () => {
    render(
      <Input
        id="service-name"
        label="Service Name"
        placeholder="auth-gateway"
        helperText="Lowercase alphanumeric identifier"
      />
    );

    const input = screen.getByLabelText("Service Name");
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("placeholder", "auth-gateway");
    expect(input).toHaveAttribute("aria-describedby", "service-name-helper");
    expect(
      screen.getByText("Lowercase alphanumeric identifier")
    ).toBeInTheDocument();
  });

  it("renders error alert and aria-invalid when error prop is provided", () => {
    render(
      <Input
        id="release-tag"
        label="Release Tag"
        error="Release tag is required"
        helperText="Format: v1.0.0"
      />
    );

    const input = screen.getByLabelText("Release Tag");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute(
      "aria-describedby",
      "release-tag-error release-tag-helper"
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Release tag is required"
    );
  });

  it("updates value upon simulated keystrokes", async () => {
    const user = userEvent.setup();
    render(<Input id="owner" label="Owner" />);

    const input = screen.getByLabelText("Owner");
    await user.type(input, "qa-team");
    expect(input).toHaveValue("qa-team");
  });
});
