
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageIntroProps {
  label: string;
  title: string;
  description: string;
}

export default function PageIntro({
  label,
  title,
  description,
}: PageIntroProps) {
  return (
    <section className="min-h-[70vh] bg-[#F5F8FC] px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-800"
        >
          <ArrowLeft size={17} /> Back to Home
        </Link>

        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
          {label}
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-[#102D50] md:text-7xl">
          {title}
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-500">
          {description}
        </p>

        <div className="mt-16 rounded-2xl border border-dashed border-blue-200 bg-white p-12 text-center">
          <p className="text-lg font-semibold text-[#102D50]">
            Something beautiful is coming.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            This page is currently being prepared.
          </p>
        </div>
      </div>
    </section>
  );
}
