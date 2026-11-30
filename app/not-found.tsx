import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DICTIONARY } from "@/lib/i18n";

export default function NotFoundPage() {
  const tr = DICTIONARY.tr.notFound;
  const en = DICTIONARY.en.notFound;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-6 text-center text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      <div className="relative max-w-lg">
        <p className="font-mono text-sm font-semibold tracking-widest text-blue-900">
          {tr.code}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-slate-900 md:text-5xl">
          {tr.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-500">
          {tr.description}
        </p>
        <p className="mt-2 text-sm text-slate-400">{en.title}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            size="lg"
            className="h-11 rounded-xl bg-slate-900 px-6 text-sm font-medium text-white hover:bg-slate-800"
          >
            <Link href="/" className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" aria-hidden={true} />
              <span>{tr.trHomeLabel}</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 rounded-xl border-slate-200 px-6 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Link href="/en">{en.enHomeLabel}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

