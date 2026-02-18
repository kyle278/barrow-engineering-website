"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type QuoteFormData = {
  projectType: string;
  intendedUse: string;
  approxSize: string;
  finishPreference: string;
  attachmentName: string;
  location: string;
  siteNotes: string;
  timeline: string;
  budgetRange: string;
  decisionStage: string;
  name: string;
  phone: string;
  email: string;
  contactMethod: string;
  consent: boolean;
};

type FieldErrors = Partial<Record<keyof QuoteFormData, string>>;

const STORAGE_KEY = "barrow-quote-form";

const initialData: QuoteFormData = {
  projectType: "",
  intendedUse: "",
  approxSize: "",
  finishPreference: "",
  attachmentName: "",
  location: "",
  siteNotes: "",
  timeline: "",
  budgetRange: "",
  decisionStage: "",
  name: "",
  phone: "",
  email: "",
  contactMethod: "",
  consent: false,
};

const stepTitles = ["Project Basics", "Scope and Specs", "Site and Timeline", "Contact Details", "Review and Submit"];

function validateStep(step: number, data: QuoteFormData): FieldErrors {
  const errors: FieldErrors = {};

  if (step === 0) {
    if (!data.projectType) errors.projectType = "Select a project type.";
    if (!data.intendedUse.trim()) errors.intendedUse = "Add intended use details.";
  }

  if (step === 1) {
    if (!data.approxSize.trim()) errors.approxSize = "Provide approximate dimensions or footprint.";
    if (!data.finishPreference) errors.finishPreference = "Select a finish preference.";
  }

  if (step === 2) {
    if (!data.location.trim()) errors.location = "Enter site county or town.";
    if (!data.timeline.trim()) errors.timeline = "Enter target timeline.";
  }

  if (step === 3) {
    if (!data.name.trim()) errors.name = "Name is required.";
    if (!data.phone.trim()) errors.phone = "Phone is required.";
    if (!data.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      errors.email = "Enter a valid email address.";
    }
    if (!data.contactMethod) errors.contactMethod = "Select preferred contact method.";
    if (!data.consent) errors.consent = "Consent is required before submission.";
  }

  return errors;
}

function progressPercent(step: number) {
  return ((step + 1) / stepTitles.length) * 100;
}

export function QuoteFlowForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<QuoteFormData>(() => {
    if (typeof window === "undefined") {
      return initialData;
    }

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        return initialData;
      }

      const parsed = JSON.parse(stored) as Partial<QuoteFormData>;
      return { ...initialData, ...parsed };
    } catch {
      return initialData;
    }
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {
      // Ignore persistence failures and continue with in-memory state.
    }
  }, [form]);

  const stepErrorCount = useMemo(() => Object.keys(errors).length, [errors]);

  const updateField = <K extends keyof QuoteFormData>(key: K, value: QuoteFormData[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const nextStep = () => {
    const nextErrors = validateStep(step, form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep((current) => Math.min(current + 1, stepTitles.length - 1));
  };

  const previousStep = () => setStep((current) => Math.max(current - 1, 0));

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const contactErrors = validateStep(3, form);
    setErrors(contactErrors);
    if (Object.keys(contactErrors).length > 0) {
      setStep(3);
      return;
    }

    setSubmitted(true);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage cleanup failures.
    }
  };

  const resetForm = () => {
    setForm(initialData);
    setErrors({});
    setStep(0);
    setSubmitted(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage cleanup failures.
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <p className="eyebrow text-emerald-700">Quote Request Sent</p>
        <h2 className="mt-2 text-2xl font-semibold text-emerald-900">Thanks, your project details are with our team.</h2>
        <p className="mt-3 text-sm leading-relaxed text-emerald-900">
          We typically respond within one business day to confirm scope, timeline, and any remaining technical details.
        </p>
        <button type="button" onClick={resetForm} className="btn-secondary mt-6">
          Start another quote
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submitForm} className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow">Quote Questionnaire</p>
          <p className="text-sm text-slate-600">
            Step {step + 1} of {stepTitles.length}: {stepTitles[step]}
          </p>
        </div>
        <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
          <div
            className="h-2 rounded-full bg-amber-500 transition-all duration-300"
            style={{ width: `${progressPercent(step)}%` }}
            aria-hidden
          />
        </div>
        {stepErrorCount > 0 ? <p className="mt-2 text-sm text-rose-600">Please fix {stepErrorCount} field(s) before continuing.</p> : null}
      </div>

      {step === 0 ? (
        <section className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="form-label">Project Type *</span>
            <select
              className="form-input"
              value={form.projectType}
              onChange={(event) => updateField("projectType", event.target.value)}
            >
              <option value="">Select project type</option>
              <option value="Residential">Residential</option>
              <option value="Agricultural">Agricultural</option>
              <option value="Industrial">Industrial</option>
              <option value="Custom">Custom Fabrication</option>
            </select>
            {errors.projectType ? <span className="form-error">{errors.projectType}</span> : null}
          </label>
          <label className="sm:col-span-2">
            <span className="form-label">Intended Use *</span>
            <textarea
              className="form-input min-h-28"
              value={form.intendedUse}
              onChange={(event) => updateField("intendedUse", event.target.value)}
              placeholder="Tell us what the structure will be used for."
            />
            {errors.intendedUse ? <span className="form-error">{errors.intendedUse}</span> : null}
          </label>
        </section>
      ) : null}

      {step === 1 ? (
        <section className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="form-label">Approximate Size / Dimensions *</span>
            <input
              className="form-input"
              type="text"
              value={form.approxSize}
              onChange={(event) => updateField("approxSize", event.target.value)}
              placeholder="Example: 14m x 8m, 4m eaves"
            />
            {errors.approxSize ? <span className="form-error">{errors.approxSize}</span> : null}
          </label>
          <label className="sm:col-span-2">
            <span className="form-label">Finish Preference *</span>
            <select
              className="form-input"
              value={form.finishPreference}
              onChange={(event) => updateField("finishPreference", event.target.value)}
            >
              <option value="">Select finish</option>
              <option value="Galvanized">Galvanized</option>
              <option value="Powder-Coated">Powder-Coated</option>
              <option value="Galvanized + Powder-Coated">Galvanized + Powder-Coated</option>
              <option value="Not Sure">Not sure yet</option>
            </select>
            {errors.finishPreference ? <span className="form-error">{errors.finishPreference}</span> : null}
          </label>
          <label className="sm:col-span-2">
            <span className="form-label">Optional File Upload (plans/photos)</span>
            <input
              className="form-input"
              type="file"
              onChange={(event) => {
                const fileName = event.target.files?.[0]?.name ?? "";
                updateField("attachmentName", fileName);
              }}
            />
            {form.attachmentName ? <span className="mt-1 block text-xs text-slate-500">Attached: {form.attachmentName}</span> : null}
          </label>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="form-label">Site Location (County/Town) *</span>
            <input
              className="form-input"
              type="text"
              value={form.location}
              onChange={(event) => updateField("location", event.target.value)}
              placeholder="Example: Carlow Town, Co. Carlow"
            />
            {errors.location ? <span className="form-error">{errors.location}</span> : null}
          </label>
          <label>
            <span className="form-label">Target Timeline *</span>
            <input
              className="form-input"
              type="text"
              value={form.timeline}
              onChange={(event) => updateField("timeline", event.target.value)}
              placeholder="Example: Install before October"
            />
            {errors.timeline ? <span className="form-error">{errors.timeline}</span> : null}
          </label>
          <label>
            <span className="form-label">Estimated Budget Range</span>
            <select
              className="form-input"
              value={form.budgetRange}
              onChange={(event) => updateField("budgetRange", event.target.value)}
            >
              <option value="">Select budget range</option>
              <option value="Under EUR 15k">Under EUR 15k</option>
              <option value="EUR 15k - EUR 35k">EUR 15k - EUR 35k</option>
              <option value="EUR 35k - EUR 75k">EUR 35k - EUR 75k</option>
              <option value="EUR 75k+">EUR 75k+</option>
            </select>
          </label>
          <label>
            <span className="form-label">Decision Stage</span>
            <select
              className="form-input"
              value={form.decisionStage}
              onChange={(event) => updateField("decisionStage", event.target.value)}
            >
              <option value="">Select decision stage</option>
              <option value="Researching options">Researching options</option>
              <option value="Collecting quotes">Collecting quotes</option>
              <option value="Ready to proceed">Ready to proceed</option>
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className="form-label">Site Notes</span>
            <textarea
              className="form-input min-h-24"
              value={form.siteNotes}
              onChange={(event) => updateField("siteNotes", event.target.value)}
              placeholder="Access constraints, planning status, or any additional notes."
            />
          </label>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="form-label">Name *</span>
            <input
              className="form-input"
              type="text"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
            {errors.name ? <span className="form-error">{errors.name}</span> : null}
          </label>
          <label>
            <span className="form-label">Phone *</span>
            <input
              className="form-input"
              type="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
            {errors.phone ? <span className="form-error">{errors.phone}</span> : null}
          </label>
          <label>
            <span className="form-label">Email *</span>
            <input
              className="form-input"
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
            {errors.email ? <span className="form-error">{errors.email}</span> : null}
          </label>
          <label>
            <span className="form-label">Preferred Contact Method *</span>
            <select
              className="form-input"
              value={form.contactMethod}
              onChange={(event) => updateField("contactMethod", event.target.value)}
            >
              <option value="">Select preference</option>
              <option value="Phone">Phone</option>
              <option value="Email">Email</option>
              <option value="Either">Either</option>
            </select>
            {errors.contactMethod ? <span className="form-error">{errors.contactMethod}</span> : null}
          </label>
          <label className="sm:col-span-2">
            <span className="flex items-start gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(event) => updateField("consent", event.target.checked)}
                className="mt-1"
              />
              <span>I agree to be contacted about this quote request. *</span>
            </span>
            {errors.consent ? <span className="form-error">{errors.consent}</span> : null}
          </label>
        </section>
      ) : null}

      {step === 4 ? (
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-lg font-semibold text-slate-900">Review your details</h3>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Project Type</dt>
              <dd className="text-sm text-slate-800">{form.projectType || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Intended Use</dt>
              <dd className="text-sm text-slate-800">{form.intendedUse || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Approximate Size</dt>
              <dd className="text-sm text-slate-800">{form.approxSize || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Finish</dt>
              <dd className="text-sm text-slate-800">{form.finishPreference || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Location</dt>
              <dd className="text-sm text-slate-800">{form.location || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Timeline</dt>
              <dd className="text-sm text-slate-800">{form.timeline || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Budget Range</dt>
              <dd className="text-sm text-slate-800">{form.budgetRange || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Decision Stage</dt>
              <dd className="text-sm text-slate-800">{form.decisionStage || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Name</dt>
              <dd className="text-sm text-slate-800">{form.name || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Phone</dt>
              <dd className="text-sm text-slate-800">{form.phone || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Email</dt>
              <dd className="text-sm text-slate-800">{form.email || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-slate-500">Preferred Contact</dt>
              <dd className="text-sm text-slate-800">{form.contactMethod || "-"}</dd>
            </div>
          </dl>
          {form.siteNotes ? (
            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Site Notes</p>
              <p className="mt-1 text-sm text-slate-800">{form.siteNotes}</p>
            </div>
          ) : null}
        </section>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <button type="button" onClick={previousStep} className="btn-secondary" disabled={step === 0}>
          Back
        </button>

        {step < stepTitles.length - 1 ? (
          <button type="button" onClick={nextStep} className="btn-primary">
            Continue
          </button>
        ) : (
          <button type="submit" className="btn-primary">
            Submit Quote Request
          </button>
        )}
      </div>
    </form>
  );
}
