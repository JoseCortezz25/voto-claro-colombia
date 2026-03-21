'use client';

import { CandidateSelect } from '@/domains/candidates/components/atoms/candidate-select';
import type { Candidate } from '@/domains/candidates/types';

interface CandidateSelectorPanelProps {
  label: string;
  candidates: Candidate[];
  value: string;
  onChange: (id: string) => void;
  disabledId: string;
}

export function CandidateSelectorPanel({
  label,
  candidates,
  value,
  onChange,
  disabledId
}: CandidateSelectorPanelProps) {
  const selectedCandidate = candidates.find(c => c.id === value);

  return (
    <div className="flex flex-col gap-2 p-6 md:p-8">
      <label className="type-meta-eyebrow text-slate-400">{label}</label>
      <CandidateSelect
        candidates={candidates}
        value={value}
        onChange={onChange}
        disabledId={disabledId}
      />
      <p className="type-body-sm mt-1 text-slate-500">
        {selectedCandidate?.party}
      </p>
    </div>
  );
}
