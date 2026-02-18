import { CTASection } from "@/components/ui/cta-section";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { ServiceCard } from "@/components/ui/service-card";
import { ServiceComparisonTable } from "@/components/ui/service-comparison-table";
import { buildMetadata } from "@/lib/metadata";
import { faqs, services } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "Steel Fabrication Services",
  description:
    "Explore residential, agricultural, and industrial steel fabrication services including custom builds, galvanizing, and powder-coated protection.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Steel Building and Fabrication Services"
        description="Choose the service path that matches your project, then move directly into a quote questionnaire with the details we need to price accurately."
        primaryCta={{ href: "/contact", label: "Request a Quote" }}
        secondaryCta={{ href: "/projects", label: "See Recent Projects" }}
      />

      <SectionContainer className="section-block pt-2 sm:pt-4">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 70}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="section-block bg-slate-50/80">
        <div className="mb-6">
          <p className="eyebrow">Service Comparison</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Which option fits your scope best?</h2>
        </div>
        <ServiceComparisonTable services={services} />
      </SectionContainer>

      <SectionContainer className="section-block">
        <div className="mb-6">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Common pre-quote questions</h2>
        </div>
        <FAQAccordion items={faqs} />
      </SectionContainer>

      <CTASection
        title="Need help choosing the right service?"
        description="Share your project requirements and we will guide you to the most suitable structure and finish specification."
        ctaLabel="Start Quote Questionnaire"
        ctaHref="/contact"
      />
    </>
  );
}
