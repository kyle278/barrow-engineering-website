import { Reveal } from "@/components/ui/reveal";

type Step = {
  title: string;
  description: string;
};

type ProcessStepsProps = {
  steps: Step[];
};

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {steps.map((step, index) => (
        <Reveal key={step.title} delay={index * 90}>
          <li className="card-hover h-full rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-amber-600">Step {index + 1}</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{step.description}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
