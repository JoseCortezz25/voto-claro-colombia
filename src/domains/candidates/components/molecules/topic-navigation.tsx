'use client';

import { TopicPill } from '@/domains/candidates/components/atoms/topic-pill';

interface TopicNavigationProps {
  topics: string[];
  activeTopic: string;
  onTopicChange: (topic: string) => void;
}

export function TopicNavigation({
  topics,
  activeTopic,
  onTopicChange
}: TopicNavigationProps) {
  return (
    <div className="hide-scrollbar overflow-x-auto border-b border-slate-100 px-6 py-6 md:px-8">
      <div className="flex min-w-max gap-2 md:gap-4">
        {topics.map(topic => (
          <TopicPill
            key={topic}
            topic={topic}
            isActive={activeTopic === topic}
            onClick={() => onTopicChange(topic)}
          />
        ))}
      </div>
    </div>
  );
}
