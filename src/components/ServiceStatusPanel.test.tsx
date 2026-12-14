import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ServiceStatusPanel } from "@/components/ServiceStatusPanel";

describe("ServiceStatusPanel async network mocking", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it("renders loading state then displays mocked service check records", async () => {
    const mockPayload = {
      service: "qa.professionalstandard.dev",
      checks: [
        {
          id: "c1",
          module: "UI Primitives",
          state: "operational",
          environment: "jsdom",
        },
        {
          id: "c2",
          module: "Billing Webhook",
          state: "degraded",
          environment: "staging",
        },
      ],
    };

    const mockFetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => mockPayload,
    });
    global.fetch = mockFetch as unknown as typeof fetch;

    render(<ServiceStatusPanel endpoint="/api/status" />);

    expect(screen.getByTestId("status-loading")).toHaveTextContent(
      "Loading service checks..."
    );

    await waitFor(() => {
      expect(screen.getByTestId("status-list")).toBeInTheDocument();
    });

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith("/api/status", {
      headers: { Accept: "application/json" },
    });
    expect(screen.getByText("UI Primitives")).toBeInTheDocument();
    expect(screen.getByText("Billing Webhook")).toBeInTheDocument();
    expect(screen.getByText("operational")).toBeInTheDocument();
    expect(screen.getByText("degraded")).toBeInTheDocument();
  });

  it("displays an error alert when the mocked HTTP response is non-OK", async () => {
    const mockFetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({}),
    });
    global.fetch = mockFetch as unknown as typeof fetch;

    render(<ServiceStatusPanel />);

    const alert = await screen.findByTestId("status-error");
    expect(alert).toHaveTextContent("Error: Request failed with status 503");
    expect(screen.queryByTestId("status-list")).not.toBeInTheDocument();
  });

  it("displays an error alert on network failure and recovers on Refresh Status", async () => {
    const user = userEvent.setup();
    const mockFetch = jest
      .fn()
      .mockRejectedValueOnce(new Error("Offline network error"))
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          service: "qa.professionalstandard.dev",
          checks: [
            {
              id: "c3",
              module: "Recovery Check",
              state: "operational",
              environment: "jsdom",
            },
          ],
        }),
      });
    global.fetch = mockFetch as unknown as typeof fetch;

    render(<ServiceStatusPanel />);

    const alert = await screen.findByTestId("status-error");
    expect(alert).toHaveTextContent("Error: Offline network error");

    await user.click(screen.getByRole("button", { name: "Refresh Status" }));

    await waitFor(() => {
      expect(screen.getByText("Recovery Check")).toBeInTheDocument();
    });
    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(screen.queryByTestId("status-error")).not.toBeInTheDocument();
  });
});
