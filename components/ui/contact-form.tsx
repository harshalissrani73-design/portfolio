"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { leadSchema } from "@/lib/validation";
import type { LeadPayload, LeadResponse } from "@/types/api";

const initialForm: LeadPayload = {
  name: "",
  email: "",
  message: "",
  source: "contact-page"
};

export function ContactForm() {
  const [form, setForm] = useState<LeadPayload>(initialForm);
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    message?: string;
  }>({ type: "idle" });
  const [loading, setLoading] = useState(false);

  const fieldCount = useMemo(() => form.message.trim().length, [form.message]);

  const updateField = (key: keyof LeadPayload, value: string) => {
    setForm((current) => ({
      ...current,
      [key]: value
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: "idle" });

    const result = leadSchema.safeParse(form);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Please review your details and try again.";
      setStatus({ type: "error", message });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(result.data)
      });

      const data = (await response.json()) as LeadResponse;

      if (!response.ok || !data.success) {
        throw new Error(data.error ?? "Unable to submit the lead right now.");
      }

      setForm(initialForm);
      setStatus({
        type: "success",
        message: "Lead captured successfully. I will follow up soon."
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Something went wrong while sending your message."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="section-frame p-6 sm:p-8 lg:p-10">
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Contact Form</p>
          <h2 className="section-title text-[2rem] sm:text-[2.4rem]">Start the conversation.</h2>
        </div>
        <p className="max-w-sm text-sm leading-7 text-mist">
          Clear problem statement, growth objective, and timeline are enough to get started.
        </p>
      </div>

      <div className="grid gap-5">
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.3em] text-mist">Name</label>
          <Input
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.3em] text-mist">Email</label>
          <Input
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.3em] text-mist">Message</label>
          <Textarea
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Tell me what you are building, where growth is leaking, and what outcome you need."
            required
          />
          <p className="mt-2 text-xs text-mist/70">{fieldCount}/2000 characters</p>
        </div>
      </div>

      {status.message ? (
        <div
          className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${
            status.type === "success"
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
              : "border-red-500/20 bg-red-500/10 text-red-200"
          }`}
        >
          {status.message}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-7 text-mist">
          This form feeds directly into the lead capture system and admin dashboard.
        </p>
        <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
          {loading ? "Sending..." : "Submit Inquiry"}
        </Button>
      </div>
    </form>
  );
}
