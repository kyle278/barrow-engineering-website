import { Reveal } from "@/components/ui/reveal";

type ValuePropsGridProps = {
  items: { title: string; detail: string }[];
};

export function ValuePropsGrid({ items }: ValuePropsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item.title} delay={index * 80}>
          <article className="card-hover h-full rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.detail}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
