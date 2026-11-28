"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { submitEnquiry } from "@/app/actions";
import { siteConfig } from "@/content/site";
import { readEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";

type FormStatus = {
  ok: boolean;
  message: string;
} | null;

const emptyEnquiry: Enquiry = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  description: "",
};

export function ContactForm() {
  const [fieldErrors, setFieldErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<FormStatus>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = readEnquiry(formData);
    const errors = validateEnquiry(values);

    setStatus(null);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setPending(true);

    try {
      const result = await submitEnquiry(formData);
      setStatus(result);

      if (result.ok) {
        form.reset();
        setFieldErrors({});
      }
    } catch {
      setStatus({
        ok: false,
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="form-grid" aria-label="Project enquiry">
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "name-error" : undefined}
        />
        {fieldErrors.name ? <p id="name-error" className="field__error">{fieldErrors.name}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "email-error" : undefined}
        />
        {fieldErrors.email ? <p id="email-error" className="field__error">{fieldErrors.email}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={Boolean(fieldErrors.phone)}
          aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
        />
        {fieldErrors.phone ? <p id="phone-error" className="field__error">{fieldErrors.phone}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="projectType">Project type</label>
        <select
          id="projectType"
          name="projectType"
          required
          defaultValue=""
          aria-invalid={Boolean(fieldErrors.projectType)}
          aria-describedby={fieldErrors.projectType ? "projectType-error" : undefined}
        >
          <option value="" disabled>Select project type</option>
          {siteConfig.projectTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        {fieldErrors.projectType ? <p id="projectType-error" className="field__error">{fieldErrors.projectType}</p> : null}
      </div>

      <div className="field form-grid__full">
        <label htmlFor="budget">Budget range</label>
        <select
          id="budget"
          name="budget"
          required
          defaultValue=""
          aria-invalid={Boolean(fieldErrors.budget)}
          aria-describedby={fieldErrors.budget ? "budget-error" : undefined}
        >
          <option value="" disabled>Select budget range</option>
          {siteConfig.budgetRanges.map((range) => (
            <option key={range} value={range}>{range}</option>
          ))}
        </select>
        {fieldErrors.budget ? <p id="budget-error" className="field__error">{fieldErrors.budget}</p> : null}
      </div>

      <div className="field form-grid__full">
        <label htmlFor="description">Project description</label>
        <textarea
          id="description"
          name="description"
          required
          maxLength={5000}
          aria-invalid={Boolean(fieldErrors.description)}
          aria-describedby={fieldErrors.description ? "description-error" : undefined}
        />
        {fieldErrors.description ? <p id="description-error" className="field__error">{fieldErrors.description}</p> : null}
      </div>

      <div className="form-grid__full" style={{ display: "grid", gap: "1rem" }}>
        <button type="submit" className="btn btn--solid" disabled={pending}>
          {pending ? "Sending…" : "Submit enquiry"}
          {!pending ? <ArrowRight size={16} aria-hidden="true" /> : null}
        </button>

        {status ? (
          <p
            role={status.ok ? "status" : "alert"}
            className={`form-status ${status.ok ? "form-status--success" : "form-status--error"}`}
          >
            {status.message}
          </p>
        ) : null}
      </div>

      <p className="form-grid__full meta" style={{ marginTop: "-0.5rem" }}>
        Studio email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </p>
    </form>
  );
}

export const emptyContactValues = emptyEnquiry;
