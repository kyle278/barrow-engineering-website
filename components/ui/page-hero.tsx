import Link from "next/link";

import { SectionContainer } from "@/components/ui/section-container";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
};

export function PageHero({ eyebrow, title, description, primaryCta, secondaryCta }: PageHeroProps) {
  return (
    <SectionContainer className="section-block pt-12 sm:pt-16">
      <div className="surface-panel relative overflow-hidden rounded-3xl border border-slate-200/80 p-8 sm:p-12">
        <div className="absolute -left-20 top-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,#d89b2b33_0%,transparent_70%)]" />
        <div className="absolute right-0 top-0 h-full w-1/3 bg-[linear-gradient(180deg,#2f4f6f0a,transparent)]" />
        <div className="relative max-w-3xl">
          {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
          <h1 className="text-balance text-3xl font-semibold text-slate-900 sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">{description}</p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {primaryCta ? (
                <Link href={primaryCta.href} className="btn-primary">
                  {primaryCta.label}
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link href={secondaryCta.href} className="btn-secondary">
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </SectionContainer>
  );
}
