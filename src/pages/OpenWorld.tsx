import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import {
  Globe, MessageSquare, Heart, Share2, MapPin, Clock,
  CirclePlus, Camera, Smile, Send, TrendingUp, Hash
} from 'lucide-react';
import { cn } from '@/lib/utils';

const freeworldPosts = [
  {
    id: 1,
    author: { name: 'cricketfan22', initials: 'cf', color: 'bg-blue-500' },
    content: "we actually won the match! 🏏 pure hype! last over was crazy — 24 runs needed and we clutched up!",
    gradient: 'from-blue-500 to-blue-700',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    location: 'stadium central',
    likes: 245, comments: 42, shares: 18,
    liked: false,
    tags: ['cricket', 'w', 'clutch'],
  },
  {
    id: 2,
    author: { name: 'travelbug', initials: 'tb', color: 'bg-green-500' },
    content: "just saw a literal celeb at the airport 👀✨ hint: just bagged a global award. vibes were immaculate — so chill!",
    gradient: 'from-green-500 to-green-700',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    location: 'international terminal',
    likes: 812, comments: 156, shares: 73,
    liked: true,
    tags: ['celeb', 'airportvibes', 'spotted'],
  },
  {
    id: 3,
    author: { name: 'foodieforever', initials: 'ff', color: 'bg-yellow-500' },
    content: "this new spot downtown has the BEST pasta. u all NEED to pull up! 🍝 truffle carbonara goes crazy hard.",
    gradient: 'from-yellow-400 to-orange-500',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    location: 'downtown eats',
    likes: 128, comments: 24, shares: 5,
    liked: false,
    tags: ['food', 'pasta', 'fire'],
  },
];

const getTimeAgo = (ts: string) => {
  const diff = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
  if (diff < 1) return 'literally rn';
  if (diff < 60) return `${diff}m ago`;
  return `${Math.floor(diff / 60)}h ago`;
};

const FreeWorld = () => {
  const [filter, setFilter] = useState('all');
  const [newPostText, setNewPostText] = useState('');
  const [likedPosts, setLikedPosts] = useState<Record<number, boolean>>({});

  const toggleLike = (id: number) =>
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));

  const isLiked = (id: number, def: boolean) =>
    likedPosts[id] !== undefined ? likedPosts[id] : def;

  return (
    <div className="min-h-screen bg-paper bg-mesh lowercase overflow-x-hidden">
      <Navbar />

      <main className="pt-28 pb-16 max-w-2xl mx-auto px-4 sm:px-6">
        {/* ── Header ── */}
        <div className="mb-10 animate-slide-bottom relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-16 w-16 bg-blue-500 border-4 border-black flex items-center justify-center shadow-[6px_6px_0_rgba(10,10,10,1)] transform rotate-3">
              <Globe className="h-8 w-8 text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-black uppercase ink-shadow-blue" style={{ fontFamily: "'Bangers', cursive", textShadow: '4px 4px 0 #1a8cff' }}>open world</h1>
          </div>
          <p className="text-xl font-bold text-black max-w-md bg-white border-4 border-black p-4 shadow-[4px_4px_0_rgba(10,10,10,1)] transform -rotate-1">
            drop your vibes. global feed for the real ones.
          </p>
        </div>

        {/* ── Create Post ── */}
        <div className="comic-panel bg-yellow-400 mb-8 p-6 animate-slide-bottom delay-75 shadow-[8px_8px_0_rgba(10,10,10,1)]">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-black bg-red-500 flex items-center justify-center text-white font-bold text-sm uppercase transform -rotate-6 shadow-[2px_2px_0_rgba(10,10,10,1)] flex-shrink-0" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              you
            </div>
            <div className="flex-1">
              <div className="relative">
                <textarea
                  className="w-full bg-white border-4 border-black p-4 min-h-[100px] text-lg font-bold text-black focus:outline-none focus:ring-0 resize-none shadow-inner"
                  placeholder="spill the tea..."
                  value={newPostText}
                  onChange={e => setNewPostText(e.target.value)}
                />
                <div className="absolute -bottom-2 -right-2 w-full h-full bg-black -z-10 border-black"></div>
              </div>

              <div className="flex justify-between items-center mt-5">
                <div className="flex gap-2">
                  {[
                    { icon: Camera, label: 'pic' },
                    { icon: MapPin,  label: 'wya' },
                    { icon: Smile,   label: 'mood' },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      className="flex items-center gap-1 px-3 py-1.5 border-2 border-black bg-white font-bold uppercase text-sm shadow-[2px_2px_0_rgba(10,10,10,1)] hover:-translate-y-1 hover:bg-yellow-100 transition-transform"
                      style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
                    >
                      <Icon className="h-4 w-4" /> {label}
                    </button>
                  ))}
                </div>

                <button
                  className="btn-comic btn-comic-blue text-lg py-2 disabled:opacity-50 disabled:pointer-events-none"
                  disabled={!newPostText.trim()}
                >
                  <Send className="h-4 w-4" /> yeet
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="flex flex-wrap items-center justify-between mb-8 gap-4 animate-slide-bottom delay-100">
          <div className="flex bg-white border-4 border-black p-1 shadow-[4px_4px_0_rgba(10,10,10,1)] transform rotate-1">
            {['all', 'following', 'popular'].map(f => (
              <button
                key={f}
                className={cn(
                  'px-4 py-2 text-xl font-bold uppercase transition-all duration-200 border-2 border-transparent',
                  filter === f
                    ? 'bg-blue-500 text-white border-black shadow-[2px_2px_0_rgba(10,10,10,1)]'
                    : 'text-black hover:bg-gray-100'
                )}
                style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 text-xl font-bold uppercase bg-red-500 text-white border-4 border-black px-4 py-2 shadow-[4px_4px_0_rgba(10,10,10,1)] hover:-translate-y-1 transition-transform transform -rotate-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
            <TrendingUp className="h-5 w-5" strokeWidth={3} /> popping off
          </button>
        </div>

        {/* ── Posts ── */}
        <div className="space-y-8">
          {freeworldPosts.map((post, idx) => (
            <div
              key={post.id}
              className="comic-panel bg-white p-6 relative card-hover animate-slide-bottom"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="absolute top-0 left-0 w-full h-3 bg-black"></div>
              <div className={cn('absolute top-3 left-0 w-full h-3', post.gradient)}></div>

              {/* Header */}
              <div className="flex items-center justify-between mt-4 mb-4">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'w-12 h-12 rounded-full border-4 border-black flex items-center justify-center text-white text-xl uppercase shadow-[4px_4px_0_rgba(10,10,10,1)]',
                    post.author.color
                  )} style={{ fontFamily: "'Bangers', cursive" }}>
                    {post.author.initials}
                  </div>
                  <div>
                    <p className="font-bold text-xl uppercase text-black leading-none" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>{post.author.name}</p>
                    <div className="flex items-center gap-2 text-xs font-bold text-black mt-1">
                      <span className="bg-gray-100 border-2 border-black px-2 py-0.5 shadow-[2px_2px_0_rgba(10,10,10,1)]">{getTimeAgo(post.timestamp)}</span>
                      {post.location && (
                        <span className="bg-yellow-200 border-2 border-black px-2 py-0.5 shadow-[2px_2px_0_rgba(10,10,10,1)]">{post.location}</span>
                      )}
                    </div>
                  </div>
                </div>

                <button className="p-2 border-2 border-black bg-white shadow-[2px_2px_0_rgba(10,10,10,1)] hover:bg-gray-100 hover:-translate-y-1 transition-transform">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="19" r="2.5"/>
                  </svg>
                </button>
              </div>

              {/* Content */}
              <p className="text-lg font-bold text-black mb-4 leading-relaxed bg-gray-50 border-2 border-black p-4 halftone-sm transform rotate-1">
                {post.content}
              </p>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1 text-sm font-bold uppercase text-white bg-black px-3 py-1 shadow-[2px_2px_0_#1a8cff] transform -rotate-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                      <Hash className="h-3.5 w-3.5 text-blue-400" strokeWidth={3} />{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Image Placeholder */}
              <div className={cn(
                'w-full h-48 border-4 border-black bg-gradient-to-br mb-6 flex items-center justify-center shadow-[4px_4px_0_rgba(10,10,10,1)]',
                post.gradient
              )}>
                <Camera className="h-12 w-12 text-white/50" />
                <div className="absolute inset-0 halftone opacity-30 pointer-events-none"></div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 border-t-4 border-black border-dashed pt-4">
                {[
                  {
                    icon: <Heart className={cn('h-5 w-5', isLiked(post.id, post.liked) ? 'fill-current text-white' : '')} strokeWidth={2.5} />,
                    label: isLiked(post.id, post.liked) ? post.likes + 1 : post.likes,
                    active: isLiked(post.id, post.liked),
                    onClick: () => toggleLike(post.id),
                    color: 'bg-red-500'
                  },
                  { icon: <MessageSquare className="h-5 w-5" strokeWidth={2.5} />, label: post.comments, active: false, onClick: () => {}, color: 'bg-blue-400' },
                  { icon: <Share2 className="h-5 w-5" strokeWidth={2.5} />,       label: 'slide',   active: false, onClick: () => {}, color: 'bg-yellow-400' },
                ].map(({ icon, label, active, onClick, color }, index) => (
                  <button
                    key={index}
                    onClick={onClick}
                    className={cn(
                      'flex items-center justify-center gap-2 px-4 py-2 text-lg font-bold uppercase border-2 border-black transition-transform hover:-translate-y-1 shadow-[4px_4px_0_rgba(10,10,10,1)]',
                      active ? `${color} text-white` : 'bg-white text-black hover:bg-gray-100'
                    )}
                    style={{ fontFamily: "'Bangers', cursive" }}
                  >
                    {icon} {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="btn-comic btn-comic-yellow text-2xl py-3 px-8 uppercase">
            <CirclePlus className="h-6 w-6 mr-2" /> keep scrolling
          </button>
        </div>
      </main>
    </div>
  );
};

export default FreeWorld;
