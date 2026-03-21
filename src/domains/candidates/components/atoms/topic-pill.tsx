'use client';

import { cn } from '@/lib/utils';

interface TopicPillProps {
  topic: string;
  isActive: boolean;
  onClick: () => void;
}

export function TopicPill({ topic, isActive, onClick }: TopicPillProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200',
        isActive
          ? 'bg-slate-900 text-white shadow-md'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      )}
    >
      {topic}
    </button>
  );
}
