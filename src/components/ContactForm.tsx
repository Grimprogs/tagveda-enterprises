"use client";

import { useState, type FormEvent } from "react";
import { Send, AlertTriangle, CheckCircle2, Mail, Loader2 } from "lucide-react";
import { COMPANY } from "@/lib/site-data";

const SERVICE_OPTIONS = [
  "Hardware & IT Services",
  "IT Services",
  "Web & App Development",
  "AI Solutions",
  "Full-Stack / Custom Software",
] as const;

const BUDGET_OPTIONS = [
  "Prefer to discuss",
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000+",
] as const;

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  description: string;
  website: string; // honeypot
}

type SubmissionState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent"; message: string }
  | { kind: "not_configured"; message: string; mailtoHref: string }
  | { kind: "error"; message: string; mailtoHref?: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function buildMailtoLink(form: FormState): string {
  const subject = `[TAGVEDA Enquiry] ${form.service} — ${form.name || "Project Inquiry"}`;
  const body = [
    "Hello Tagveda,",
    "",
    `Name: ${form.name}`,
    `Business Email: ${form.email}`,
    `Phone Number: ${form.phone}`,
    `Company Name: ${form.company || "Not provided"}`,
    `Service Required: ${form.service}`,
    `Project Budget: ${form.budget || "Prefer to discuss"}`,
    "",
    "Project Description:",
    form.description,
  ].join("\n");

  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ initialService }: { initialService?: string }) {
  const matchedService = SERVICE_OPTIONS.includes(
    initialService as (typeof SERVICE_OPTIONS)[number],
  )
    ? (initialService as string)
    : SERVICE_OPTIONS[1];

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: matchedService,
    budget: "",
    description: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmissionState>({ kind: "idle" });

  function validateClient(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = "Please enter a valid business email address.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number (7 to 15 digits).";
    }
    if (!form.service) {
      errors.service = "Please select a service.";
    }
    if (form.description.trim().length < 3) {
      errors.description =
        "Please enter a brief message or project description.";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      document.getElementById(Object.keys(errors)[0])?.focus();
      setStatus({
        kind: "error",
        message: "Please complete all required fields accurately.",
      });
      return;
    }

    setFieldErrors({});
    setStatus({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        status?: string;
        message?: string;
        errors?: Record<string, string>;
      };

      if (response.status === 503 || data.status === "not_configured") {
        setStatus({
          kind: "not_configured",
          message:
            data.message ||
            "Automated email dispatch is awaiting server SMTP environment configuration.",
          mailtoHref: buildMailtoLink(form),
        });
        return;
      }

      if (!response.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setStatus({
          kind: "error",
          message:
            data.message ||
            "Unable to submit your enquiry right now. You can send it directly via email below.",
          mailtoHref: buildMailtoLink(form),
        });
        return;
      }

      setStatus({
        kind: "sent",
        message:
          data.message ||
          "Thank you. Your project enquiry has been sent to Tagveda.",
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: matchedService,
        budget: "",
        description: "",
        website: "",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "A network error occurred while submitting the form. Use the pre-filled email button below to reach us directly.",
        mailtoHref: buildMailtoLink(form),
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-md border border-[#DCE2EA] bg-white p-6 sm:p-8 shadow-xs"
    >
      <div className="border-b border-[#E8EDF3] pb-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D3AF3E]">
          ENQUIRY FORM
        </p>
        <h2 className="mt-1.5 text-xl font-bold text-[#0A2342] sm:text-2xl">
          Project details
        </h2>
        <p className="mt-1 text-sm text-[#4A586B]">
          Fields marked with <span className="text-red-600">*</span> are
          required.
        </p>
      </div>

      {/* Honeypot anti-spam trap (visually hidden from human users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0A2342]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="name"
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            autoComplete="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[#172334] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              fieldErrors.name
                ? "border-red-500 focus:ring-red-200"
                : "border-[#DCE2EA] focus:border-[#0A2342] focus:ring-[#D3AF3E]/30"
            }`}
          />
          {fieldErrors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-600">
              {fieldErrors.name}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0A2342]"
          >
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            autoComplete="email"
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[#172334] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              fieldErrors.email
                ? "border-red-500 focus:ring-red-200"
                : "border-[#DCE2EA] focus:border-[#0A2342] focus:ring-[#D3AF3E]/30"
            }`}
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0A2342]"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            aria-invalid={!!fieldErrors.phone}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            autoComplete="tel"
            name="phone"
            type="tel"
            required
            placeholder="+91 98XXXXXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[#172334] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              fieldErrors.phone
                ? "border-red-500 focus:ring-red-200"
                : "border-[#DCE2EA] focus:border-[#0A2342] focus:ring-[#D3AF3E]/30"
            }`}
          />
          {fieldErrors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0A2342]"
          >
            Company Name{" "}
            <span className="text-[#4A586B] font-normal">(Optional)</span>
          </label>
          <input
            id="company"
            autoComplete="organization"
            name="company"
            type="text"
            placeholder="Your organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="mt-1.5 w-full rounded-sm border border-[#DCE2EA] px-3.5 py-2.5 text-sm text-[#172334] placeholder:text-slate-400 focus:border-[#0A2342] focus:outline-none focus:ring-2 focus:ring-[#D3AF3E]/30"
          />
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0A2342]"
          >
            Service Required <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            aria-invalid={!!fieldErrors.service}
            aria-describedby={fieldErrors.service ? "service-error" : undefined}
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={`mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#172334] focus:outline-none focus:ring-2 ${
              fieldErrors.service
                ? "border-red-500 focus:ring-red-200"
                : "border-[#DCE2EA] focus:border-[#0A2342] focus:ring-[#D3AF3E]/30"
            }`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p id="service-error" className="mt-1 text-xs text-red-600">
              {fieldErrors.service}
            </p>
          )}
        </div>

        {/* Project Budget */}
        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0A2342]"
          >
            Project Budget{" "}
            <span className="text-[#4A586B] font-normal">(Optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="mt-1.5 w-full rounded-sm border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm text-[#172334] focus:border-[#0A2342] focus:outline-none focus:ring-2 focus:ring-[#D3AF3E]/30"
          >
            <option value="">Select budget range (optional)</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Description */}
      <div className="mt-5">
        <label
          htmlFor="description"
          className="block text-xs font-semibold uppercase tracking-wider text-[#0A2342]"
        >
          Project Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="description"
          aria-invalid={!!fieldErrors.description}
          aria-describedby={
            fieldErrors.description ? "description-error" : undefined
          }
          name="description"
          rows={5}
          required
          placeholder="Outline your goals, core workflows, integrations, or timeline constraints..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[#172334] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
            fieldErrors.description
              ? "border-red-500 focus:ring-red-200"
              : "border-[#DCE2EA] focus:border-[#0A2342] focus:ring-[#D3AF3E]/30"
          }`}
        />
        {fieldErrors.description && (
          <p id="description-error" className="mt-1 text-xs text-red-600">
            {fieldErrors.description}
          </p>
        )}
      </div>

      {/* Status Notices */}
      {status.kind === "sent" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-sm border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div>
            <p className="font-semibold">Enquiry Dispatched</p>
            <p className="mt-0.5 text-emerald-800">{status.message}</p>
          </div>
        </div>
      )}

      {status.kind === "not_configured" && (
        <div
          role="status"
          className="mt-6 rounded-sm border border-[#D3AF3E] bg-[#FDF9EC] p-4 text-sm text-[#172334]"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#0A2342]" />
            <div className="space-y-2.5">
              <div>
                <p className="font-bold text-[#0A2342]">
                  Automated Email Dispatch Not Yet Configured
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A586B]">
                  {status.message} Your form details have been validated and are
                  ready to send via your email client.
                </p>
              </div>
              <a
                href={status.mailtoHref}
                className="inline-flex items-center gap-2 rounded-sm bg-[#0A2342] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#113057]"
              >
                <Mail className="h-3.5 w-3.5 text-[#D3AF3E]" />
                <span>Send Pre-Filled Email to {COMPANY.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {status.kind === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
            <div className="space-y-2">
              <p className="font-semibold">{status.message}</p>
              {status.mailtoHref && (
                <a
                  href={status.mailtoHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2342] underline hover:text-[#D3AF3E]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open pre-filled email to {COMPANY.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#4A586B]">
          Direct email:{" "}
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-semibold text-[#0A2342] underline decoration-[#D3AF3E] underline-offset-2"
          >
            {COMPANY.email}
          </a>
        </p>

        <button
          type="submit" aria-busy={status.kind==="submitting"}
          disabled={status.kind === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D3AF3E] px-6 py-3 text-sm font-semibold text-[#0A2342] shadow-xs transition-colors hover:bg-[#C29D2E] disabled:opacity-60 cursor-pointer"
        >
          {status.kind === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
