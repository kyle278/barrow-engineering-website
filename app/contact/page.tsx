import { QuoteFlowForm } from "@/components/forms/quote-flow-form";
import { PageHero } from "@/components/ui/page-hero";
import { SectionContainer } from "@/components/ui/section-container";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "Request a Steel Fabrication Quote",
  description:
    "Start the Barrow Engineering quote questionnaire for residential, agricultural, or industrial steel projects in Carlow and surrounding counties.",
  path: "/contact",
});

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  areaServed: siteConfig.serviceArea,
  openingHours: siteConfig.hours,
  url: `${siteConfig.domain}/contact`,
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      <PageHero
        eyebrow="Contact"
        title="Request a Quote"
        description="Complete the multi-step questionnaire to share project type, size, location, and timeline. We respond within one business day."
      />

      <SectionContainer className="section-block pt-2 sm:pt-4">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <QuoteFlowForm />

          <aside className="space-y-4">
            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-xl font-semibold text-slate-900">Contact Methods</h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>
                  <strong className="text-slate-900">Phone:</strong> {siteConfig.phone}
                </li>
                <li>
                  <strong className="text-slate-900">Email:</strong> {siteConfig.email}
                </li>
                <li>
                  <strong className="text-slate-900">Hours:</strong> {siteConfig.hours}
                </li>
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white">
              <h2 className="text-xl font-semibold">Service Area</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">{siteConfig.serviceArea}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                We respond to quote requests within one business day for most projects.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-xl font-semibold text-slate-900">Location</h2>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">Barrow Engineering</p>
                <p>Carlow, Ireland</p>
                <p className="mt-2">On-site consultations available across surrounding counties.</p>
              </div>
            </article>
          </aside>
        </div>
      </SectionContainer>
    </>
  );
}
