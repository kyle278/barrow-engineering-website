import Link from "next/link";

import type { Service } from "@/lib/site-data";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="card-hover rounded-2xl border border-slate-200 bg-white p-6">
      <p className="eyebrow mb-3">{service.shortLabel}</p>
      <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">{service.summary}</p>
      <ul className="mt-5 space-y-2 text-sm text-slate-700">
        {service.benefits.slice(0, 2).map((benefit) => (
          <li key={benefit} className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-amber-500" aria-hidden />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
      <Link href={`/services/${service.slug}`} className="mt-6 inline-flex items-center text-sm font-semibold text-slate-900 underline-offset-4 hover:underline">
        Explore service
      </Link>
    </article>
  );
}
