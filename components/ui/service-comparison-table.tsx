import type { Service } from "@/lib/site-data";

type ServiceComparisonTableProps = {
  services: Service[];
};

export function ServiceComparisonTable({ services }: ServiceComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="min-w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Service</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Best For</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Lead Time</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Finish Options</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service.slug} className="border-b border-slate-100 align-top last:border-none">
              <td className="px-4 py-4 text-sm font-semibold text-slate-900">{service.shortLabel}</td>
              <td className="px-4 py-4 text-sm text-slate-700">{service.bestFor}</td>
              <td className="px-4 py-4 text-sm text-slate-700">{service.timeline}</td>
              <td className="px-4 py-4 text-sm text-slate-700">{service.finishes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
