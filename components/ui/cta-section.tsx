import Link from "next/link";

import { SectionContainer } from "@/components/ui/section-container";

type CTASectionProps = {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function CTASection({
  title,
  description,
  ctaLabel = "Request a Quote",
  ctaHref = "/contact",
}: CTASectionProps) {
  return (
    <SectionContainer className="section-block py-12 sm:py-16">
      <div className="rounded-3xl border border-slate-900/10 bg-slate-900 px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
            <p className="mt-3 text-slate-200">{description}</p>
          </div>
          <Link href={ctaHref} className="btn-primary-on-dark">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}
