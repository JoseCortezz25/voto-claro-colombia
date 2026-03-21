'use client';

import { createContext, use, useState } from 'react';
import type { Candidate } from '@/domains/candidates/types';

interface ComparatorContextValue {
  candidates: Candidate[];
  cand1Id: string;
  cand2Id: string;
  setCand1Id: (id: string) => void;
  setCand2Id: (id: string) => void;
  handleSelectCandidate: (candidateId: string) => void;
}

const ComparatorContext = createContext<ComparatorContextValue | null>(null);

interface ComparatorProviderProps {
  candidates: Candidate[];
  children: React.ReactNode;
}

export function ComparatorProvider({
  candidates,
  children
}: ComparatorProviderProps) {
  const [cand1Id, setCand1Id] = useState(candidates[0].id);
  const [cand2Id, setCand2Id] = useState(candidates[1].id);

  const handleSelectCandidate = (candidateId: string) => {
    if (cand1Id !== candidateId) {
      setCand2Id(cand1Id);
      setCand1Id(candidateId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ComparatorContext
      value={{
        candidates,
        cand1Id,
        cand2Id,
        setCand1Id,
        setCand2Id,
        handleSelectCandidate
      }}
    >
      {children}
    </ComparatorContext>
  );
}

export function useComparator() {
  const ctx = use(ComparatorContext);
  if (!ctx)
    throw new Error('useComparator must be used inside <ComparatorProvider>');
  return ctx;
}
