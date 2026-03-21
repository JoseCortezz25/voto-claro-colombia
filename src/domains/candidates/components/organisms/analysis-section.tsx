'use client';

import { CandidateAnalysisCard } from '@/domains/candidates/components/molecules/candidate-analysis-card';
import { useComparator } from '@/domains/candidates/context/comparator-context';

export function AnalysisSection() {
  const { candidates, handleSelectCandidate } = useComparator();

  return (
    <>
      <div className="mb-6 flex items-center gap-4">
        <h2 className="text-[2rem] leading-[1.1] font-bold text-slate-900">
          Análisis de las propuestas
        </h2>
      </div>
      <p className="type-body-lg mb-12 max-w-3xl text-slate-600">
        ¿Son estas propuestas realistas? Conoce el resumen de cada candidato y
        explora nuestro análisis de viabilidad financiera, legal y técnica para
        no &quot;comer cuento&quot;.
      </p>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {candidates.map((candidate, index) => (
          <CandidateAnalysisCard
            key={candidate.id}
            candidate={candidate}
            index={index}
            onSelectForComparison={handleSelectCandidate}
          />
        ))}
      </div>
    </>
  );
}
