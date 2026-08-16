import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Ghost, Shield, MessageSquare, AlertTriangle, EyeOff, Lock, CirclePlus, Send, Skull } from 'lucide-react';
import { cn } from '@/lib/utils';

const anonymousPosts = [
  {
    id: 1,
    content: "just saw something sketchy on my way home. idk if i should report it or just mind my business. kinda shook rn.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    replies: 12,
  },
  {
    id: 2,
    content: "manager is forcing us to do unpaid ot and threatening to fire anyone who complains. is this even legal? we're trapped.",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    replies: 28,
  },
  {
    id: 3,
    content: "found evidence of our local gov being super corrupt. money going straight to their families' shell companies. dropping the receipts soon.",
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    replies: 45,
  },
];

const getTimeAgo = (ts: string) => {
  const diff = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
  if (diff < 60) return `${diff}m ago`;
  return `${Math.floor(diff / 60)}h ago`;
};

// simpler comic background instead of the star field
const ComicNoiseBg = () => (
  <div className="fixed inset-0 -z-10 bg-[#0a0a1a] halftone-sm noise">
    <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/80 to-[#0a0a1a]"></div>
  </div>
);

const Nowhere = () => {
  const [newPostText, setNewPostText] = useState('');

  return (
    <div className="min-h-screen text-white relative overflow-x-hidden lowercase">
      <ComicNoiseBg />

      <div className="relative z-10">
        <Navbar />

        <main className="pt-28 pb-16 max-w-2xl mx-auto px-4 sm:px-6">
          {/* ── Header ── */}
          <div className="mb-12 text-center animate-slide-bottom relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-20 -z-10"></div>
            
            <div className="inline-flex items-center justify-center h-20 w-20 bg-purple-600 border-4 border-white shadow-[6px_6px_0_rgba(255,255,255,1)] mb-6 transform rotate-6">
              <Ghost className="h-10 w-10 text-white" strokeWidth={2.5} />
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-white mb-4 uppercase ink-shadow" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '2px' }}>anon flex</h1>
            
            <p className="font-bold text-lg max-w-md mx-auto bg-black border-2 border-white p-3 shadow-[4px_4px_0_#a855f7] transform -rotate-1">
              the void. speak your truth. no names, no tracking, just vibes.
            </p>

            {/* Privacy Badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 animate-slide-bottom delay-100">
              {[
                { icon: EyeOff, label: 'no tracking' },
                { icon: Shield, label: 'ip hidden' },
                { icon: Lock,   label: 'e2e encryption' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-black border-2 border-purple-500 px-4 py-2 text-sm font-bold uppercase shadow-[2px_2px_0_#a855f7]"
                  style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
                >
                  <Icon className="h-4 w-4 text-purple-400" strokeWidth={3} /> {label}
                </div>
              ))}
            </div>
          </div>

          {/* ── Warning ── */}
          <div className="bg-yellow-400 border-4 border-black p-5 mb-8 animate-slide-bottom delay-100 shadow-[6px_6px_0_rgba(255,255,255,1)] transform rotate-1 text-black">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-8 w-8 text-black flex-shrink-0" strokeWidth={2.5} />
              <div>
                <p className="text-2xl font-black uppercase mb-1" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>warning: ghost mode</p>
                <p className="text-sm font-bold leading-relaxed bg-white border-2 border-black p-2">
                  you are fully hidden here. but don't be toxic. no illegal stuff, no harassment. stay real.
                </p>
              </div>
            </div>
          </div>

          {/* ── Create Post ── */}
          <div className="bg-black border-4 border-purple-500 shadow-[8px_8px_0_#a855f7] mb-10 p-6 animate-slide-bottom delay-150 transform -rotate-1">
            <div className="flex gap-4">
              <div className="w-12 h-12 border-4 border-white bg-purple-600 flex items-center justify-center flex-shrink-0 transform rotate-3 shadow-[2px_2px_0_rgba(255,255,255,1)]">
                <Ghost className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <textarea
                  className="w-full bg-[#111] border-4 border-white p-4 min-h-[120px] text-lg font-bold text-white focus:outline-none focus:border-purple-500 transition-colors resize-none placeholder-gray-500"
                  placeholder="spill the tea anonymously..."
                  value={newPostText}
                  onChange={e => setNewPostText(e.target.value)}
                />

                <div className="flex justify-between items-center mt-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-purple-400 bg-[#111] border-2 border-purple-500 px-3 py-1 uppercase" style={{ fontFamily: "'Bangers', cursive" }}>
                    <Shield className="h-4 w-4" />
                    identity secured
                  </div>

                  <button
                    className="flex items-center gap-2 bg-white text-black border-4 border-black font-black uppercase px-6 py-2 shadow-[4px_4px_0_rgba(255,255,255,1)] hover:-translate-y-1 hover:bg-purple-500 hover:text-white transition-all disabled:opacity-50 disabled:pointer-events-none"
                    style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px', fontSize: '1.2rem' }}
                    disabled={!newPostText.trim()}
                  >
                    <Send className="h-5 w-5" /> yeet into void
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Posts ── */}
          <div className="space-y-8">
            {anonymousPosts.map((post, idx) => (
              <div
                key={post.id}
                className="bg-black border-4 border-white shadow-[6px_6px_0_#a855f7] animate-slide-bottom card-hover"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {/* Header */}
                <div className="px-5 pt-5 pb-4 flex items-center justify-between border-b-4 border-white/20 border-dashed">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center transform -rotate-6">
                      <Skull className="h-6 w-6 text-black" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-xl font-black text-white uppercase flex items-center gap-2 leading-none" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                        anon ghost
                        <Shield className="h-4 w-4 text-purple-500" />
                      </p>
                      <p className="text-sm font-bold text-purple-400 mt-1 bg-[#111] border-2 border-white px-2 py-0.5 inline-block">{getTimeAgo(post.timestamp)}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="px-5 py-6">
                  <p className="text-lg font-bold text-white leading-relaxed mb-6 bg-[#111] border-2 border-white p-4 halftone-sm opacity-90">
                    {post.content}
                  </p>

                  <button className="flex items-center gap-2 text-lg font-bold uppercase text-black bg-white border-4 border-black px-4 py-2 shadow-[4px_4px_0_#a855f7] hover:-translate-y-1 transition-transform" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                    <MessageSquare className="h-5 w-5" strokeWidth={2.5} />
                    chatter ({post.replies})
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <button
              className="bg-black text-white border-4 border-white font-black uppercase text-xl px-8 py-3 shadow-[6px_6px_0_#a855f7] hover:-translate-y-1 hover:bg-purple-600 transition-all flex items-center gap-2 mx-auto"
              style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
            >
              <CirclePlus className="h-6 w-6" /> load more ghosts
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Nowhere;
