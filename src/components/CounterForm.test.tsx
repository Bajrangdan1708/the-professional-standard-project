import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CounterForm } from "@/components/CounterForm";

describe("CounterForm interaction suite", () => {
  it("increments and decrements the displayed integer when buttons are clicked", async () => {
    const user = userEvent.setup();
    render(<CounterForm initialCount={0} />);

    const counter = screen.getByTestId("counter-value");
    const incrementBtn = screen.getByRole("button", { name: "Increment" });
    const decrementBtn = screen.getByRole("button", { name: "Decrement" });

    expect(counter).toHaveTextContent("0");
    expect(decrementBtn).toBeDisabled();

    await user.click(incrementBtn);
    expect(counter).toHaveTextContent("1");
    expect(decrementBtn).toBeEnabled();

    await user.click(incrementBtn);
    expect(counter).toHaveTextContent("2");

    await user.click(decrementBtn);
    expect(counter).toHaveTextContent("1");
  });

  it("updates input field state upon simulated keystrokes and validates submission", async () => {
    const user = userEvent.setup();
    const handleSave = jest.fn();

    render(<CounterForm initialCount={1} onSave={handleSave} />);

    const input = screen.getByLabelText("Verification Label");
    const saveBtn = screen.getByRole("button", { name: "Save State" });

    // Empty submission triggers validation message
    await user.click(saveBtn);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a verification label before saving."
    );
    expect(handleSave).not.toHaveBeenCalled();

    // Keystrokes update input value and clear validation error
    await user.type(input, "sprint-4-rc");
    expect(input).toHaveValue("sprint-4-rc");
    expect(
      screen.getByText("Current input length: 11 characters")
    ).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Increment" }));
    await user.click(saveBtn);

    expect(handleSave).toHaveBeenCalledWith({
      note: "sprint-4-rc",
      count: 2,
    });
    expect(screen.getByTestId("saved-record")).toHaveTextContent(
      'Recorded "sprint-4-rc" with count 2'
    );
  });

  it("resets counter and input state when Reset is clicked", async () => {
    const user = userEvent.setup();
    render(<CounterForm initialCount={3} />);

    const input = screen.getByLabelText("Verification Label");
    await user.click(screen.getByRole("button", { name: "Increment" }));
    await user.type(input, "staging-check");
    await user.click(screen.getByRole("button", { name: "Save State" }));

    expect(screen.getByTestId("counter-value")).toHaveTextContent("4");
    expect(screen.getByTestId("saved-record")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByTestId("counter-value")).toHaveTextContent("3");
    expect(input).toHaveValue("");
    expect(screen.queryByTestId("saved-record")).not.toBeInTheDocument();
  });
});
