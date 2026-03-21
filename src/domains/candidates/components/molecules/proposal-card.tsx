import { cn } from '@/lib/utils';

interface ProposalCardProps {
  topic: string;
  proposal: string;
  color: string;
}

export function ProposalCard({ topic, proposal, color }: ProposalCardProps) {
  return (
    <div className="relative">
      <div
        className={cn(
          'absolute top-0 bottom-0 -left-6 w-1 rounded-r-full opacity-50 md:-left-8',
          color
        )}
      />
      <h3 className="type-title-topic font-display mb-4 flex items-center gap-2 text-slate-900">
        {topic}
      </h3>
      <p className="type-body-lg text-slate-600">{proposal}</p>
    </div>
  );
}
