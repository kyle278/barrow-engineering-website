import { CTASection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { ProjectFilterGallery } from "@/components/projects/project-filter-gallery";
import { SectionContainer } from "@/components/ui/section-container";
import { buildMetadata } from "@/lib/metadata";
import { projects } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "Project Gallery and Case Studies",
  description:
    "Browse completed residential, agricultural, and industrial steel projects delivered across Carlow and surrounding counties.",
  path: "/projects",
});

const caseStudies = projects.slice(0, 3);

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Steel Building Projects"
        description="Recent project examples showing the challenge, solution, and practical outcome for clients across multiple sectors."
        primaryCta={{ href: "/contact", label: "Start Your Project" }}
      />

      <SectionContainer className="section-block pt-2 sm:pt-4">
        <ProjectFilterGallery projects={projects} />
      </SectionContainer>

      <SectionContainer className="section-block bg-slate-50/80">
        <div className="mb-6">
          <p className="eyebrow">Case Highlights</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Challenge to outcome</h2>
        </div>
        <div className="space-y-4">
          {caseStudies.map((project) => (
            <article key={project.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
                <p className="text-sm text-slate-500">
                  {project.category} | {project.location}
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">Challenge:</strong> {project.challenge}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">Solution:</strong> {project.solution}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">Outcome:</strong> {project.outcome}
              </p>
            </article>
          ))}
        </div>
      </SectionContainer>

      <CTASection
        title="Have a similar project in mind?"
        description="Use the quote questionnaire to share site details, intended use, and preferred timeline."
        ctaLabel="Request a Quote"
        ctaHref="/contact"
      />
    </>
  );
}
