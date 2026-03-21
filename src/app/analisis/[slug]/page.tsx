import { candidates } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BrainCircuit } from 'lucide-react';
import Markdown from 'react-markdown';
import { ShareButtons } from '@/components/molecules/share-buttons';

export default async function AnalysisPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const candidate = candidates.find(c => c.id === id);

  if (!candidate) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      {/* Colombian Flag Top Bar */}
      <div className="flex h-3 w-full shrink-0">
        <div className="w-1/2 bg-[#FCD116]"></div>
        <div className="w-1/4 bg-[#003893]"></div>
        <div className="w-1/4 bg-[#CE1126]"></div>
      </div>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 md:py-20">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al comparador
        </Link>

        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100/50 text-indigo-600">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-bold text-slate-900">
              Deep Search AI
            </span>
          </div>

          <h1 className="font-display mb-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            {candidate.name}
          </h1>
          <p className="text-sm font-bold tracking-widest text-slate-400 uppercase">
            {candidate.party}
          </p>

          <ShareButtons candidateName={candidate.name} />
        </div>

        <div className="space-y-16">
          {Object.entries(candidate.analysis).map(([topic, text]) => (
            <section key={topic}>
              <h2 className="font-display mb-6 flex items-center gap-3 text-2xl font-bold text-slate-900">
                <div
                  className={`h-2 w-2 rounded-full ${candidate.color}`}
                ></div>
                {topic}
              </h2>
              <div className="prose prose-slate prose-lg prose-p:leading-relaxed max-w-none text-slate-600">
                <Markdown>{text}</Markdown>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export function generateStaticParams() {
  return candidates.map(candidate => ({
    id: candidate.id
  }));
}
