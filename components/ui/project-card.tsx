import type { Project } from "@/lib/site-data";

type ProjectCardProps = {
  project: Project;
};

function getCategoryTone(category: Project["category"]) {
  switch (category) {
    case "Residential":
      return "from-slate-100 to-slate-50";
    case "Agricultural":
      return "from-amber-100 to-white";
    default:
      return "from-blue-100 to-white";
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card-hover overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className={`h-32 bg-gradient-to-br ${getCategoryTone(project.category)} p-5`}>
        <p className="inline-flex rounded-full bg-slate-900/90 px-3 py-1 text-xs font-semibold text-white">{project.category}</p>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
        <p className="mt-1 text-sm text-slate-500">{project.location}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">{project.outcome}</p>
      </div>
    </article>
  );
}
