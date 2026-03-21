import { Hero } from '@/components/organisms/hero';
import { ComparatorProvider } from '@/domains/candidates/context/comparator-context';
import { CandidateComparator } from '@/domains/candidates/components/organisms/candidate-comparator';
import { AnalysisSection } from '@/domains/candidates/components/organisms/analysis-section';
import { NeutralityDisclaimer } from '@/components/molecules/neutrality-disclaimer';
import { CANDIDATES } from '@/domains/candidates/data';

export default function Home() {
  return (
    <div className="">
      <Hero />
      <ComparatorProvider candidates={CANDIDATES}>
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-24 px-6 pb-24">
          <CandidateComparator />
          <section id="analisis-ai" className="scroll-mt-8">
            <AnalysisSection />
          </section>
          <NeutralityDisclaimer />
        </main>
      </ComparatorProvider>
    </div>
  );
}
