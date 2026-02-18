import { Reveal } from "@/components/ui/reveal";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type TestimonialGridProps = {
  items: Testimonial[];
};

export function TestimonialGrid({ items }: TestimonialGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item.name} delay={index * 100}>
          <article className="card-hover h-full rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm leading-relaxed text-slate-700">&ldquo;{item.quote}&rdquo;</p>
            <p className="mt-5 text-sm font-semibold text-slate-900">{item.name}</p>
            <p className="text-xs text-slate-500">{item.role}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
