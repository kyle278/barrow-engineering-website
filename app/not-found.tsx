import Link from "next/link";

import { SectionContainer } from "@/components/ui/section-container";

export default function NotFoundPage() {
  return (
    <SectionContainer className="section-block py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-3 text-sm text-slate-700">The page you requested does not exist or has moved.</p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back Home
          </Link>
          <Link href="/contact" className="btn-secondary">
            Request a Quote
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}
