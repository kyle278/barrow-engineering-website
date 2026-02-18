import { CTASection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { ProcessSteps } from "@/components/ui/process-steps";
import { SectionContainer } from "@/components/ui/section-container";
import { buildMetadata } from "@/lib/metadata";
import { counties, siteConfig } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "About Our Steel Fabrication Team",
  description:
    "Learn about Barrow Engineering, our project process, and our commitment to quality steel fabrication and installation across the region.",
  path: "/about",
});

const process = [
  {
    title: "Consult",
    description: "We define intended use, sizing, location constraints, and finish requirements.",
  },
  {
    title: "Design and Fabricate",
    description: "Frames and components are fabricated to specification with required protection systems.",
  },
  {
    title: "Install and Support",
    description: "On-site delivery is coordinated for practical handover and long-term reliability.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Built on practical engineering and dependable delivery"
        description="Barrow Engineering is a Carlow-based steel fabrication business focused on strong structures, clear communication, and consistent workmanship."
        primaryCta={{ href: "/contact", label: "Request a Quote" }}
      />

      <SectionContainer className="section-block pt-2 sm:pt-4">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-2xl font-semibold text-slate-900">Our Story</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              We support residential, agricultural, and industrial clients with steel structures engineered for long-term performance. Every project starts with clear scope definition and ends with a structure ready for practical use.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Our approach is direct: understand the requirement, fabricate accurately, and install professionally. That keeps projects efficient and outcomes dependable.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
            <h2 className="text-2xl font-semibold">Quality and Compliance</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200">
              <li>Specification-led fabrication for structural confidence.</li>
              <li>Galvanized and powder-coated systems for corrosion protection.</li>
              <li>Clear quality checks through fabrication and installation stages.</li>
              <li>Delivery built around site safety and practical sequencing.</li>
            </ul>
          </article>
        </div>
      </SectionContainer>

      <SectionContainer className="section-block bg-slate-50/80">
        <div className="mb-6">
          <p className="eyebrow">How We Work</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Simple process, technical focus</h2>
        </div>
        <ProcessSteps steps={process} />
      </SectionContainer>

      <SectionContainer className="section-block">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="eyebrow">Service Area</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">Coverage across Carlow and surrounding counties</h2>
          <p className="mt-3 text-sm text-slate-700">Primary area: {siteConfig.serviceArea}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {counties.map((county) => (
              <li key={county} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700">
                Co. {county}
              </li>
            ))}
          </ul>
        </div>
      </SectionContainer>

      <CTASection
        title="Ready to discuss your project?"
        description="Share your project requirements and we will guide the best structural and finish solution."
        ctaLabel="Start Quote Questionnaire"
        ctaHref="/contact"
      />
    </>
  );
}
