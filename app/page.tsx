import Link from "next/link";

import { CTASection } from "@/components/ui/cta-section";
import { ProcessSteps } from "@/components/ui/process-steps";
import { ProjectCard } from "@/components/ui/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { ServiceCard } from "@/components/ui/service-card";
import { TestimonialGrid } from "@/components/ui/testimonial-grid";
import { TrustMetricsStrip } from "@/components/ui/trust-metrics-strip";
import { ValuePropsGrid } from "@/components/ui/value-props-grid";
import { buildMetadata } from "@/lib/metadata";
import { projects, services, siteConfig, testimonials } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "Steel Sheds and Fabrication in Carlow, Ireland",
  description:
    "Barrow Engineering designs, fabricates, and installs galvanized and powder-coated steel structures for residential, agricultural, and industrial clients.",
  path: "/",
});

const valueProps = [
  {
    title: "Engineered Structural Frames",
    detail: "Every build starts with practical structural planning, not generic templates.",
  },
  {
    title: "Premium Corrosion Protection",
    detail: "Galvanized and powder-coated options extend service life in exposed Irish conditions.",
  },
  {
    title: "Custom-Built to Spec",
    detail: "Dimensions, access points, and internal layouts are shaped around your site and use case.",
  },
  {
    title: "Built for Irish Weather",
    detail: "Materials and detailing are selected for wind, moisture, and long-term durability.",
  },
  {
    title: "Practical Install Delivery",
    detail: "Fabrication and on-site installation are managed to keep projects moving smoothly.",
  },
  {
    title: "Fast Quote Response",
    detail: "The quote questionnaire captures scope quickly so your project can be priced without delay.",
  },
];

const processSteps = [
  {
    title: "Consultation and Scope",
    description: "We capture requirements, site constraints, and intended usage to define the right steel solution.",
  },
  {
    title: "Engineering and Fabrication",
    description: "Your project is fabricated with specified finishes and build details for long-term performance.",
  },
  {
    title: "Installation and Handover",
    description: "Structures are installed professionally with clear handover expectations and support.",
  },
];

export default function HomePage() {
  return (
    <>
      <SectionContainer className="section-block pt-12 sm:pt-16">
        <div className="grid gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:items-stretch">
          <div className="surface-panel relative overflow-hidden rounded-3xl border border-slate-200/80 p-8 sm:p-10">
            <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[linear-gradient(120deg,#2f4f6f12,transparent)] sm:block" />
            <p className="eyebrow hero-enter">Carlow Steel Fabrication Specialists</p>
            <h1 className="hero-enter-delay mt-4 text-balance text-4xl font-semibold text-slate-900 sm:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="hero-enter-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {siteConfig.description}
            </p>
            <div className="hero-enter-delay-2 mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Request a Quote
              </Link>
              <Link href="/projects" className="btn-secondary">
                View Projects
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white">
            <p className="eyebrow text-slate-300">Coverage</p>
            <h2 className="mt-4 text-3xl font-semibold">From garden sheds to industrial steel units.</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-200">
              We fabricate and install steel structures for residential, agricultural, and commercial clients across Carlow and surrounding counties.
            </p>
            <div className="mt-8 space-y-3">
              <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-4">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-300">Core Services</p>
                <p className="mt-1 text-sm">Sheds, farm buildings, commercial units, and custom fabrication.</p>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-4">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-300">Finish Systems</p>
                <p className="mt-1 text-sm">Galvanized and powder-coated options for corrosion resistance.</p>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer className="section-block pt-2 sm:pt-4">
        <TrustMetricsStrip />
      </SectionContainer>

      <SectionContainer className="section-block" id="services">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">Built around how your site actually works.</h2>
          </div>
          <Link href="/services" className="btn-secondary">
            All Services
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 70}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="section-block bg-slate-50/80">
        <div className="mb-8">
          <p className="eyebrow">Why Choose Barrow Engineering</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Reliable steel structures with practical execution.</h2>
        </div>
        <ValuePropsGrid items={valueProps} />
      </SectionContainer>

      <SectionContainer className="section-block" id="projects">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Featured Projects</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">Completed builds across residential, farm, and industrial sites.</h2>
          </div>
          <Link href="/projects" className="btn-secondary">
            View All Projects
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project, index) => (
            <Reveal key={project.id} delay={index * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="section-block bg-slate-50/80">
        <div className="mb-8">
          <p className="eyebrow">Process</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Straightforward delivery from quote to handover.</h2>
        </div>
        <ProcessSteps steps={processSteps} />
      </SectionContainer>

      <SectionContainer className="section-block">
        <div className="mb-8">
          <p className="eyebrow">Client Feedback</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">What clients say after delivery.</h2>
        </div>
        <TestimonialGrid items={testimonials} />
      </SectionContainer>

      <CTASection
        title="Ready to price your project?"
        description="Start the multi-step quote questionnaire to share your project scope, location, and timeline."
        ctaLabel="Start Quote Questionnaire"
        ctaHref="/contact"
      />
    </>
  );
}
