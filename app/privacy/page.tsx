import { PageHero } from "@/components/ui/page-hero";
import { SectionContainer } from "@/components/ui/section-container";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Barrow Engineering handles contact details and project information provided through the website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This page explains how project and contact data submitted through the quote questionnaire is handled."
      />

      <SectionContainer className="section-block pt-2 sm:pt-4">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
          <h2 className="text-xl font-semibold text-slate-900">Information We Collect</h2>
          <p className="mt-3">
            We collect the details you submit through the quote questionnaire, including contact information, project scope, and location details.
          </p>

          <h2 className="mt-6 text-xl font-semibold text-slate-900">How We Use It</h2>
          <p className="mt-3">Project information is used to prepare estimates, respond to enquiries, and provide relevant project follow-up communication.</p>

          <h2 className="mt-6 text-xl font-semibold text-slate-900">Data Retention</h2>
          <p className="mt-3">Submitted data is retained only as long as necessary to support your enquiry and related project delivery activity.</p>

          <h2 className="mt-6 text-xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-3">If you need access, correction, or removal of your submitted data, contact us through the details listed on the Contact page.</p>
        </article>
      </SectionContainer>
    </>
  );
}
