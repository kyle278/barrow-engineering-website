import { Reveal } from "@/components/ui/reveal";
import { trustMetrics } from "@/lib/site-data";

export function TrustMetricsStrip() {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
      {trustMetrics.map((metric, index) => (
        <Reveal key={metric.label} delay={index * 80} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">{metric.label}</p>
          <p className="mt-2 text-base font-semibold text-slate-900">{metric.value}</p>
        </Reveal>
      ))}
    </div>
  );
}
