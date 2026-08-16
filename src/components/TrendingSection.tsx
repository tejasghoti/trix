import React, { useState } from 'react';
import { TrendingUp, MessageSquare, Share2, MapPin, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

const trendingIncidents = [
  {
    id: 1, type: 'fire', title: 'downtown is literally cooking',
    description: 'yo huge fire at main st. avoid this area rn.',
    location: 'downtown ny', reportCount: 42,
    upvotes: 128, downvotes: 3, comments: 26,
    timeAgo: '15 min ago', verified: true,
    emoji: '🔥', tagColor: 'bg-red-500 text-white', tag: 'oh snap',
  },
  {
    id: 2, type: 'traffic', title: 'i-95 is a parking lot',
    description: 'lanes blocked, gonna be stuck here for min 30 mins.',
    location: 'i-95 north', reportCount: 23,
    upvotes: 85, downvotes: 4, comments: 14,
    timeAgo: '32 min ago', verified: true,
    emoji: '🚗', tagColor: 'bg-purple-500 text-white', tag: 'cooked',
  },
  {
    id: 3, type: 'weather', title: 'flash flood vibes',
    description: 'heavy rain causing street floods. stay dry fam.',
    location: 'east district', reportCount: 18,
    upvotes: 65, downvotes: 2, comments: 9,
    timeAgo: '45 min ago', verified: false,
    emoji: '⛈️', tagColor: 'bg-blue-400 text-white', tag: 'wet',
  },
];

const TrendingSection = () => {
  const [votes, setVotes] = useState<Record<number, 'up' | 'down' | null>>({});

  const vote = (id: number, dir: 'up' | 'down') =>
    setVotes(prev => ({ ...prev, [id]: prev[id] === dir ? null : dir }));

  return (
    <div className="w-full comic-panel bg-white overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b-4 border-black bg-yellow-400 halftone-sm flex items-center justify-between">
        <h2 className="font-bold text-3xl flex items-center gap-2 text-black uppercase" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '2px' }}>
          <TrendingUp className="h-6 w-6 text-black" strokeWidth={3} />
          trending rn
        </h2>
        <span className="text-sm font-bold bg-black text-white px-2 py-1 transform rotate-3">
          {trendingIncidents.length} drops
        </span>
      </div>

      {/* List */}
      <div className="divide-y-4 divide-black divide-dashed flex-1 overflow-y-auto bg-paper">
        {trendingIncidents.map(inc => (
          <div key={inc.id} className="p-5 hover:bg-yellow-50 transition-colors group cursor-none relative">
            
            {/* custom cursor element area handling can be complex, just rely on the global cursor for now */}
            
            <div className="flex items-start gap-4">
              {/* Emoji block */}
              <div className="w-14 h-14 bg-white border-4 border-black flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform shadow-[4px_4px_0_rgba(10,10,10,1)]">
                {inc.emoji}
              </div>

              <div className="flex-1 min-w-0">
                {/* Title + time */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-2xl text-black uppercase leading-none" style={{ fontFamily: "'Bangers', cursive" }}>{inc.title}</h3>
                  <span className="text-xs font-bold bg-white border-2 border-black px-2 py-0.5 flex-shrink-0">{inc.timeAgo}</span>
                </div>

                <p className="text-sm text-black font-bold mb-3 leading-snug">{inc.description}</p>

                {/* Location + Count */}
                <div className="flex items-center gap-3 text-sm font-bold text-black mb-3">
                  <span className="flex items-center gap-1 bg-white border-2 border-black px-2 py-1 shadow-[2px_2px_0_rgba(10,10,10,1)]">
                    <MapPin className="h-4 w-4" /> {inc.location}
                  </span>
                  <span className="bg-black text-white px-2 py-1 uppercase text-xs" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                    {inc.reportCount} hits
                  </span>
                </div>

                {/* Tags + Verified */}
                <div className="flex items-center gap-2 mb-4">
                  <span className={cn('text-xs font-bold uppercase px-3 py-1 border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)]', inc.tagColor)} style={{ fontFamily: "'Bangers', cursive" }}>
                    #{inc.tag}
                  </span>
                  {inc.verified && (
                    <span className="text-xs font-bold uppercase px-3 py-1 bg-green-400 border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] text-black transform rotate-2">
                      no cap
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => vote(inc.id, 'up')}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-1 rounded-none font-bold uppercase text-sm border-2 border-black transition-transform hover:-translate-y-1',
                      votes[inc.id] === 'up'
                        ? 'bg-green-400 shadow-[2px_2px_0_rgba(10,10,10,1)]'
                        : 'bg-white hover:bg-gray-100 hover:shadow-[2px_2px_0_rgba(10,10,10,1)]'
                    )}
                    style={{ fontFamily: "'Bangers', cursive" }}
                  >
                    🔥 {(inc.upvotes) + (votes[inc.id] === 'up' ? 1 : 0)} w
                  </button>

                  <button
                    onClick={() => vote(inc.id, 'down')}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-1 rounded-none font-bold uppercase text-sm border-2 border-black transition-transform hover:-translate-y-1',
                      votes[inc.id] === 'down'
                        ? 'bg-red-400 shadow-[2px_2px_0_rgba(10,10,10,1)]'
                        : 'bg-white hover:bg-gray-100 hover:shadow-[2px_2px_0_rgba(10,10,10,1)]'
                    )}
                    style={{ fontFamily: "'Bangers', cursive" }}
                  >
                    💀 {(inc.downvotes) + (votes[inc.id] === 'down' ? 1 : 0)} l
                  </button>

                  <button className="ml-auto flex items-center gap-1.5 px-3 py-1 bg-white font-bold text-sm border-2 border-black hover:shadow-[2px_2px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1">
                    <Share2 className="h-4 w-4" /> <span className="uppercase" style={{ fontFamily: "'Bangers', cursive" }}>slide</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-4 border-t-4 border-black bg-white">
        <button className="w-full btn-comic btn-comic-yellow text-center text-xl uppercase py-2">
          see all &rarr;
        </button>
      </div>
    </div>
  );
};

export default TrendingSection;
