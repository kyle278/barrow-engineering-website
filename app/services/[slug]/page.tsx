import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InlineQuoteForm } from "@/components/forms/inline-quote-form";
import { CTASection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { ProjectCard } from "@/components/ui/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionContainer } from "@/components/ui/section-container";
import { buildMetadata } from "@/lib/metadata";
import { getRelatedProjects, getServiceBySlug, services, siteConfig } from "@/lib/site-data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return buildMetadata({
      title: "Service Not Found",
      description: "The requested service page is unavailable.",
      path: "/services",
    });
  }

  return buildMetadata({
    title: service.title,
    description: `${service.summary} ${service.intro}`,
    path: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(service);

  return (
    <>
      <PageHero
        eyebrow="Service Detail"
        title={service.title}
        description={service.intro}
        primaryCta={{ href: "/contact", label: "Request a Quote" }}
        secondaryCta={{ href: "/projects", label: "View Projects" }}
      />

      <SectionContainer className="section-block pt-2 sm:pt-4">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Key benefits</h2>
            <ul className="mt-4 space-y-3">
              {service.benefits.map((benefit, index) => (
                <Reveal key={benefit} delay={index * 80}>
                  <li className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700">{benefit}</li>
                </Reveal>
              ))}
            </ul>

            <h2 className="mt-8 text-2xl font-semibold text-slate-900">Technical options</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.options.map((option, index) => (
                <Reveal key={option} delay={index * 60}>
                  <li className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">{option}</li>
                </Reveal>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
              <p>
                <strong className="text-slate-900">Service area:</strong> {siteConfig.serviceArea}
              </p>
              <p className="mt-2">
                <strong className="text-slate-900">Typical lead time:</strong> {service.timeline}
              </p>
              <p className="mt-2">
                <strong className="text-slate-900">Finish system:</strong> {service.finishes}
              </p>
            </div>
          </div>

          <div>
            <InlineQuoteForm serviceTitle={service.title} />
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              For full pricing, continue to the multi-step quote questionnaire with project size, timeline, and location details.
            </p>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer className="section-block bg-slate-50/80">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-semibold text-slate-900">Related projects</h2>
          <Link href="/projects" className="btn-secondary">
            View All Projects
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      <CTASection
        title="Need a precise quote for this service?"
        description="Complete the full quote questionnaire and our team will respond with a project-aligned estimate."
        ctaLabel="Start Quote Questionnaire"
        ctaHref="/contact"
      />
    </>
  );
}
