'use client';

import { useState } from 'react';
import { CandidateSelectorPanel } from '@/domains/candidates/components/molecules/candidate-selector-panel';
import { TopicNavigation } from '@/domains/candidates/components/molecules/topic-navigation';
import { ProposalCard } from '@/domains/candidates/components/molecules/proposal-card';
import { useComparator } from '@/domains/candidates/context/comparator-context';
import { TOPICS } from '@/domains/candidates/data';

export function CandidateComparator() {
  const { candidates, cand1Id, cand2Id, setCand1Id, setCand2Id } =
    useComparator();
  const [activeTopic, setActiveTopic] = useState(TOPICS[0]);

  const candidate1 = candidates.find(c => c.id === cand1Id);
  const candidate2 = candidates.find(c => c.id === cand2Id);

  return (
    <section
      id="comparador"
      className="scroll-mt-8 overflow-hidden rounded-3xl border border-slate-200/60 bg-white shadow-sm"
    >
      {/* Selectors */}
      <div className="grid grid-cols-1 divide-y divide-slate-100 border-b border-slate-100 bg-slate-50/50 md:grid-cols-2 md:divide-x md:divide-y-0">
        <CandidateSelectorPanel
          label="Candidato 1"
          candidates={candidates}
          value={cand1Id}
          onChange={setCand1Id}
          disabledId={cand2Id}
        />
        <CandidateSelectorPanel
          label="Candidato 2"
          candidates={candidates}
          value={cand2Id}
          onChange={setCand2Id}
          disabledId={cand1Id}
        />
      </div>

      {/* Topics Navigation */}
      <TopicNavigation
        topics={TOPICS}
        activeTopic={activeTopic}
        onTopicChange={setActiveTopic}
      />

      {/* Comparison Content */}
      <div className="min-h-[300px] bg-white p-6 md:p-8">
        <div
          key={activeTopic}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16"
        >
          {candidate1 && (
            <ProposalCard
              topic={activeTopic}
              proposal={candidate1.proposals[activeTopic] ?? ''}
              color={candidate1.color}
            />
          )}
          {candidate2 && (
            <ProposalCard
              topic={activeTopic}
              proposal={candidate2.proposals[activeTopic] ?? ''}
              color={candidate2.color}
            />
          )}
        </div>
      </div>
    </section>
  );
}
