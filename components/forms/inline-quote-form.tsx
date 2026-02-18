"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type InlineQuoteFormProps = {
  serviceTitle: string;
};

export function InlineQuoteForm({ serviceTitle }: InlineQuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !location.trim()) {
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
        Thanks, your initial details are captured for {serviceTitle}. Continue to the full questionnaire to complete your quote request.
        <Link href="/contact" className="mt-3 inline-flex font-semibold underline">
          Continue to full quote form
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-600">Quick start for {serviceTitle}</p>
      <label>
        <span className="form-label">Name</span>
        <input className="form-input" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label>
        <span className="form-label">Email</span>
        <input className="form-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label>
        <span className="form-label">Site Location</span>
        <input className="form-input" value={location} onChange={(event) => setLocation(event.target.value)} />
      </label>
      <button type="submit" className="btn-primary justify-self-start">
        Save and Continue
      </button>
    </form>
  );
}
