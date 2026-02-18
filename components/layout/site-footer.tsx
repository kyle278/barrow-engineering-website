import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { navItems, siteConfig } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo className="mb-4" />
          <p className="max-w-md text-sm leading-relaxed text-slate-700">{siteConfig.description}</p>
          <p className="mt-4 text-sm text-slate-700">Service Area: {siteConfig.serviceArea}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Navigation</h2>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-slate-700 transition-colors hover:text-slate-900">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="text-sm text-slate-700 transition-colors hover:text-slate-900">
                Privacy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>{siteConfig.phone}</li>
            <li>{siteConfig.email}</li>
            <li>{siteConfig.hours}</li>
          </ul>
          <Link href="/contact" className="btn-secondary mt-5 inline-flex">
            Start Quote Questionnaire
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <p>{new Date().getFullYear()} Barrow Engineering. All rights reserved.</p>
          <p>Steel fabrication and structural engineering in Carlow, Ireland.</p>
        </div>
      </div>
    </footer>
  );
}
