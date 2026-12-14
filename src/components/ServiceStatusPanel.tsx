"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export interface ServiceCheckItem {
  id: string;
  module: string;
  state: "operational" | "degraded";
  environment: string;
}

export interface ServiceStatusResponse {
  service: string;
  checks: ServiceCheckItem[];
}

export interface ServiceStatusPanelProps {
  endpoint?: string;
}

async function fetchServiceStatus(
  endpoint: string
): Promise<ServiceStatusResponse> {
  const response = await fetch(endpoint, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Fetches module verification records over HTTP and renders loading, data, and error states.
 */
export function ServiceStatusPanel({
  endpoint = "/api/status",
}: ServiceStatusPanelProps) {
  const [data, setData] = useState<ServiceStatusResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    fetchServiceStatus(endpoint)
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
          setError("");
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : "Unable to load service status";
          setError(message);
          setData(null);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  async function handleRefresh() {
    setLoading(true);
    setError("");

    try {
      const payload = await fetchServiceStatus(endpoint);
      setData(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to load service status";
      setError(message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card
      title="Network Layer & Async Fetch Audit"
      subtitle="Executes an HTTP request to inspect module readiness and error handling."
      tag="Phase 3"
      footer={`Endpoint: ${endpoint}`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-mono text-[#52524D]">
            {data ? `Target: ${data.service}` : "Target: Pending response"}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void handleRefresh()}
            isLoading={loading}
          >
            Refresh Status
          </Button>
        </div>

        {loading && !data ? (
          <p
            role="status"
            data-testid="status-loading"
            className="border border-[#EEEEEA] bg-[#FAFAF8] px-3 py-4 text-xs font-mono text-[#52524D] rounded-sm"
          >
            Loading service checks...
          </p>
        ) : null}

        {error ? (
          <div
            role="alert"
            data-testid="status-error"
            className="border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-3 text-xs text-[#991B1B] rounded-sm"
          >
            Error: {error}
          </div>
        ) : null}

        {data && !error ? (
          <ul
            data-testid="status-list"
            className="divide-y divide-[#EEEEEA] border border-[#EEEEEA] rounded-sm"
          >
            {data.checks.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4 px-3 py-2.5 text-xs"
              >
                <div>
                  <p className="font-medium text-[#141413]">{item.module}</p>
                  <p className="font-mono text-[11px] text-[#52524D]">
                    {item.environment}
                  </p>
                </div>
                <span
                  className={[
                    "border px-2 py-0.5 font-mono text-[11px] uppercase rounded-sm",
                    item.state === "operational"
                      ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]"
                      : "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]",
                  ].join(" ")}
                >
                  {item.state}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Card>
  );
}
