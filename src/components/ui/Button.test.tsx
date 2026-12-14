import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/components/ui/Button";

describe("Button component", () => {
  it("mounts without crashing and renders text payload via children prop", () => {
    render(<Button>Deploy Build</Button>);
    const button = screen.getByRole("button", { name: "Deploy Build" });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("type", "button");
    expect(button).not.toHaveClass("rounded-full");
  });

  it("applies variant and size classes and calls onClick when enabled", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(
      <Button variant="secondary" size="lg" onClick={handleClick}>
        Run Audit
      </Button>
    );

    const button = screen.getByRole("button", { name: "Run Audit" });
    expect(button).toHaveClass("bg-[#1D4ED8]", "px-5", "py-2.5");

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders loading text and disables interaction when isLoading is true", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(
      <Button isLoading onClick={handleClick}>
        Submit
      </Button>
    );

    const button = screen.getByRole("button", { name: "Processing..." });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("supports outline and danger variants and explicit disabled prop", () => {
    const { rerender } = render(
      <Button variant="outline" size="sm" disabled>
        Cancel
      </Button>
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveClass("bg-white");

    rerender(
      <Button variant="danger" type="submit">
        Delete
      </Button>
    );

    const dangerButton = screen.getByRole("button", { name: "Delete" });
    expect(dangerButton).toHaveClass("bg-[#B91C1C]");
    expect(dangerButton).toHaveAttribute("type", "submit");
  });
});
