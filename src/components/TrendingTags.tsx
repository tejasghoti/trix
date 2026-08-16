import React from 'react';
import { Hash } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  tags: string[];
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
}

const TrendingTags = ({ tags, selectedTag, onSelectTag }: Props) => {
  if (tags.length === 0) return null;

  return (
    <div className="mb-8 comic-panel bg-white p-4">
      <h2 className="text-2xl font-black uppercase mb-3 flex items-center gap-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
        <Hash className="h-6 w-6 text-blue-500" /> trending tags
      </h2>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => onSelectTag(selectedTag === tag ? null : tag)}
            className={cn(
              "px-3 py-1 text-sm font-bold uppercase border-2 border-black transition-transform hover:-translate-y-0.5",
              selectedTag === tag ? "bg-black text-white" : "bg-blue-100 hover:bg-blue-200"
            )}
          >
            {tag}
          </button>
        ))}
        {selectedTag && (
          <button
            onClick={() => onSelectTag(null)}
            className="px-3 py-1 text-sm font-bold uppercase border-2 border-dashed border-gray-400 text-gray-500 hover:text-black hover:border-black"
          >
            clear filter
          </button>
        )}
      </div>
    </div>
  );
};

export default TrendingTags;
