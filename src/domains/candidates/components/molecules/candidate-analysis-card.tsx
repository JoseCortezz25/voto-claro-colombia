'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Candidate } from '@/domains/candidates/types';

interface CandidateAnalysisCardProps {
  candidate: Candidate;
  index: number;
  onSelectForComparison: (candidateId: string) => void;
}

export function CandidateAnalysisCard({
  candidate,
  index,
  onSelectForComparison
}: CandidateAnalysisCardProps) {
  return (
    <div className="group relative flex flex-col border-2 border-slate-900 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#0f172a]">
      {/* Technical Header */}
      <div className="flex items-center justify-between border-b-2 border-slate-900 bg-slate-50 p-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-[#FCD116]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#003893]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#CE1126]" />
        </div>
        <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          ID: {candidate.id.substring(0, 3)}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col overflow-hidden p-8">
        {/* Background Number */}
        <div className="font-display pointer-events-none absolute -top-3 right-0 text-[4rem] leading-none font-black text-slate-50 select-none">
          0{index + 1}
        </div>

        <h3 className="relative z-10 mb-3 text-[1.75rem] leading-[1.1] font-bold text-slate-900 decoration-4 underline-offset-4 group-hover:underline">
          {candidate.name}
        </h3>

        <div className="relative z-10 mb-6 flex items-center gap-3">
          <div className={`h-3 w-3 ${candidate.color}`} />
          <p className="type-meta-eyebrow text-slate-500">{candidate.party}</p>
        </div>

        <p className="type-body-base relative z-10 mb-8 flex-1 text-slate-600">
          {candidate.summary}
        </p>

        <div className="relative z-10 mt-auto flex flex-col gap-3">
          <Link
            href={`/analisis/${candidate.id}`}
            className="flex w-full items-center justify-between bg-slate-900 px-6 py-4 font-bold text-white transition-colors hover:bg-slate-800"
          >
            Ver Análisis
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>

          <button
            onClick={() => onSelectForComparison(candidate.id)}
            className="flex w-full items-center justify-center gap-2 border-2 border-slate-200 py-3 font-bold text-slate-600 transition-colors hover:border-slate-900 hover:text-slate-900"
          >
            Comparar ahora
          </button>
        </div>
      </div>
    </div>
  );
}
