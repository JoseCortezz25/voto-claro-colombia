'use client';

import { ChevronDown } from 'lucide-react';
import type { Candidate } from '@/domains/candidates/types';

interface CandidateSelectProps {
  candidates: Candidate[];
  value: string;
  onChange: (id: string) => void;
  disabledId: string;
}

export function CandidateSelect({
  candidates,
  value,
  onChange,
  disabledId
}: CandidateSelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="type-label-display font-display w-full cursor-pointer appearance-none bg-transparent pr-10 text-slate-900 focus:outline-none"
      >
        {candidates.map(c => (
          <option key={c.id} value={c.id} disabled={c.id === disabledId}>
            {c.name}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-6 w-6 -translate-y-1/2 text-slate-400" />
    </div>
  );
}
