import React from "react";
import { ArrowRight, Globe, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { CASE_DEMOS } from "@/lib/caseDemos";
import type { Locale } from "@/lib/i18n";

const NODE_ICONS = {
  client: Smartphone,
  edge: Globe,
  compiled: Layers,
  security: ShieldCheck,
};

/** 4-node architectural delivery flow diagram for technical stakeholders. */
export function ArchitectureDiagram({ locale }: { locale: Locale }) {
  const { eyebrow, title, nodes } = CASE_DEMOS[locale].diagram;

  return (
    <section className="mt-14 rounded-3xl border border-slate-200 bg-[#FAFAFA] p-8 md:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 md:text-2xl">
        {title}
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
        {nodes.map((node, index) => {
          const Icon = NODE_ICONS[node.id];
          const isLast = index === nodes.length - 1;
          return (
            <div key={node.id} className="relative flex items-stretch">
              <div className="flex w-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800">
                      <Icon className="h-4 w-4" aria-hidden={true} />
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-blue-900">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold tracking-tight text-slate-900">
                    {node.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {node.subtitle}
                  </p>
                </div>
                <span className="mt-4 inline-flex w-fit rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700">
                  {node.metric}
                </span>
              </div>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden items-center justify-center md:flex md:-mr-3 md:ml-1 md:z-10"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-xs">
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

