"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export interface CounterFormProps {
  initialCount?: number;
  onSave?: (payload: { note: string; count: number }) => void;
}

/**
 * Interactive form state module pairing integer counter controls with a controlled text input.
 */
export function CounterForm({ initialCount = 0, onSave }: CounterFormProps) {
  const [count, setCount] = useState<number>(initialCount);
  const [note, setNote] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [savedRecord, setSavedRecord] = useState<string>("");

  function handleIncrement() {
    setCount((prev) => prev + 1);
  }

  function handleDecrement() {
    setCount((prev) => Math.max(0, prev - 1));
  }

  function handleReset() {
    setCount(initialCount);
    setNote("");
    setError("");
    setSavedRecord("");
  }

  function handleNoteChange(event: React.ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;
    setNote(nextValue);
    if (error && nextValue.trim().length > 0) {
      setError("");
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) {
      setError("Enter a verification label before saving.");
      return;
    }

    setError("");
    setSavedRecord(`Recorded "${trimmed}" with count ${count}`);
    if (onSave) {
      onSave({ note: trimmed, count });
    }
  }

  return (
    <Card
      title="Interactive Form & Counter Audit"
      subtitle="Verifies synchronous state mutations on button clicks and controlled input keystrokes."
      tag="Phase 2"
      footer="All state transitions execute deterministically in client memory."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="flex flex-col gap-3 border border-[#EEEEEA] bg-[#FAFAF8] p-4 rounded-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#52524D]">
              Mutated Integer State
            </p>
            <p
              data-testid="counter-value"
              className="mt-1 font-mono text-2xl font-semibold text-[#141413]"
            >
              {count}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" onClick={handleIncrement}>
              Increment
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecrement}
              disabled={count === 0}
            >
              Decrement
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </div>

        <Input
          id="audit-label-input"
          label="Verification Label"
          placeholder="e.g., release-candidate-1"
          value={note}
          onChange={handleNoteChange}
          error={error}
          helperText={`Current input length: ${note.length} characters`}
        />

        <div className="flex items-center justify-between gap-4">
          <Button type="submit" variant="primary" size="md">
            Save State
          </Button>
          {savedRecord ? (
            <p
              role="status"
              data-testid="saved-record"
              className="text-xs font-mono text-[#141413]"
            >
              {savedRecord}
            </p>
          ) : null}
        </div>
      </form>
    </Card>
  );
}
