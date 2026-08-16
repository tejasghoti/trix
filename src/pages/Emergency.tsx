import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Flame, ArrowUp, MessageSquare, Share2, Clock, MapPin, Shield, Check, Skull } from 'lucide-react';
import { cn } from '@/lib/utils';
import IncidentForm from '@/components/IncidentForm';

const emergencyIncidents = [
  {
    id: 1, type: 'fire', title: 'downtown is cooking',
    description: 'five-story commercial building on fire. mad fire trucks on scene. avoid area rn.',
    severity: 'critical', status: 'active',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    location: 'downtown, main st',
    author: 'firedept', isAnonymous: false,
    verified: true, officialResponse: true,
    upvotes: 128, downvotes: 3, comments: 42,
    imageColor: 'bg-red-500 halftone-red',
  },
  {
    id: 2, type: 'accident', title: 'bumper cars on i-95',
    description: 'multi-vehicle collision on highway. expect massive delays, maybe 30+ mins. totally cooked.',
    severity: 'critical', status: 'active',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    location: 'i-95 north',
    author: 'trafficalert', isAnonymous: false,
    verified: true, officialResponse: true,
    upvotes: 89, downvotes: 2, comments: 31,
    imageColor: 'bg-yellow-400 halftone',
  },
];

const getTimeAgo = (ts: string) => {
  const diff = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
  if (diff < 60) return `${diff} min ago`;
  return `${Math.floor(diff / 60)} hr ago`;
};

const statusConfig: Record<string, { label: string; cls: string }> = {
  active:     { label: 'rn',     cls: 'bg-red-500 text-white' },
  responding: { label: 'omw', cls: 'bg-yellow-400 text-black' },
  resolved:   { label: 'gg',   cls: 'bg-green-400 text-black' },
};

const severityBorderColor: Record<string, string> = {
  critical: 'border-l-red-500',
  high:     'border-l-yellow-400',
  medium:   'border-l-blue-400',
};

const Emergency = () => {
  const [filter, setFilter] = useState('all');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const filtered = emergencyIncidents.filter(inc => {
    if (filter === 'no cap') return inc.verified;
    if (filter === 'official') return inc.officialResponse;
    return true;
  });

  return (
    <div className="min-h-screen bg-paper bg-mesh lowercase">
      <Navbar />
      <IncidentForm isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />

      <main className="pt-28 pb-16 max-w-5xl mx-auto px-4 sm:px-6">
        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6 relative">
          <div className="animate-slide-bottom relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-16 w-16 bg-red-500 border-4 border-black flex items-center justify-center shadow-[6px_6px_0_rgba(10,10,10,1)] transform -rotate-6">
                <Flame className="h-8 w-8 text-yellow-400 fill-yellow-400" />
              </div>
              <h1 className="text-6xl md:text-7xl font-black text-black uppercase ink-shadow-yellow" style={{ fontFamily: "'Bangers', cursive" }}>oh snap</h1>
            </div>
            <p className="text-xl font-bold text-black max-w-md bg-white border-4 border-black p-4 shadow-[4px_4px_0_rgba(10,10,10,1)] transform rotate-1">
              critical alerts only. stay safe, stay woke.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 animate-slide-left delay-100 z-10">
            {/* Filter tabs */}
            <div className="flex bg-white border-4 border-black p-1 shadow-[4px_4px_0_rgba(10,10,10,1)]">
              {['all', 'no cap', 'official'].map(f => (
                <button
                  key={f}
                  className={cn(
                    'px-4 py-2 text-xl font-bold uppercase transition-all duration-200 border-2 border-transparent',
                    filter === f
                      ? 'bg-yellow-400 border-black shadow-[2px_2px_0_rgba(10,10,10,1)]'
                      : 'text-black hover:bg-gray-100'
                  )}
                  style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <button
              className="btn-comic btn-comic-red text-xl py-3"
              onClick={() => setIsReportModalOpen(true)}
            >
              drop alert
            </button>
          </div>
        </div>

        {/* ── Active Alerts Count ── */}
        <div className="flex items-center justify-between mb-8 bg-black text-white p-4 border-4 border-black transform -rotate-1 shadow-[6px_6px_0_#FFD60A] animate-slide-bottom delay-150">
          <p className="text-lg font-bold uppercase" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
            tracking <span className="text-red-400 text-2xl">{filtered.length}</span> active chaotic zones
          </p>
          <div className="flex items-center gap-2 text-sm text-yellow-400 font-bold uppercase" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-80" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600 border border-white" />
            </span>
            live rn
          </div>
        </div>

        {/* ── Incidents ── */}
        <div className="space-y-8">
          {filtered.map((incident, idx) => {
            const status = statusConfig[incident.status] ?? statusConfig.active;

            return (
              <div
                key={incident.id}
                className={cn(
                  'comic-panel bg-white transition-all duration-300 card-hover animate-slide-bottom relative',
                  incident.severity === 'critical' ? 'comic-panel-red' : 'comic-panel-yellow'
                )}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {/* warning tape */}
                {incident.severity === 'critical' && (
                  <div className="absolute top-0 right-0 w-32 h-8 bg-yellow-400 border-b-4 border-l-4 border-black font-bold uppercase text-black flex items-center justify-center transform rotate-12 translate-x-4 -translate-y-4 shadow-[4px_4px_0_rgba(10,10,10,1)]" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '2px' }}>
                    danger zone
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Color block visual */}
                    <div className={cn(
                      'flex-shrink-0 h-32 w-full md:w-40 border-4 border-black flex items-center justify-center shadow-[4px_4px_0_rgba(10,10,10,1)] transform -rotate-2',
                      incident.imageColor
                    )}>
                      <Skull className="h-12 w-12 text-black opacity-80" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Top row */}
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className={cn(
                            'text-sm font-bold uppercase tracking-widest px-3 py-1 border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] transform rotate-1',
                            incident.severity === 'critical'
                              ? 'bg-red-500 text-white'
                              : 'bg-yellow-400 text-black'
                          )} style={{ fontFamily: "'Bangers', cursive" }}>
                            {incident.severity}
                          </span>
                          {incident.verified && (
                            <span className="flex items-center gap-1 text-xs font-bold uppercase bg-green-400 text-black px-2 py-1 border-2 border-black">
                              <Check className="h-4 w-4" strokeWidth={3} /> no cap
                            </span>
                          )}
                          {incident.officialResponse && (
                            <span className="flex items-center gap-1 text-xs font-bold uppercase bg-blue-400 text-white px-2 py-1 border-2 border-black">
                              <Shield className="h-4 w-4" /> official
                            </span>
                          )}
                        </div>
                        <span className={cn('text-sm font-bold uppercase px-3 py-1 border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] flex-shrink-0', status.cls)} style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                          {status.label}
                        </span>
                      </div>

                      <h3 className="text-3xl font-black text-black mb-3 uppercase leading-none" style={{ fontFamily: "'Bangers', cursive" }}>{incident.title}</h3>
                      <p className="text-base text-black font-bold mb-4 leading-relaxed bg-gray-50 border-2 border-black p-3 halftone-sm w-fit transform -rotate-1">{incident.description}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-black mb-4">
                        <span className="flex items-center gap-1.5 bg-yellow-100 border-2 border-black px-2 py-1 shadow-[2px_2px_0_rgba(10,10,10,1)]">
                          <Clock className="h-4 w-4" /> {getTimeAgo(incident.timestamp)}
                        </span>
                        <span className="flex items-center gap-1.5 bg-yellow-100 border-2 border-black px-2 py-1 shadow-[2px_2px_0_rgba(10,10,10,1)]">
                          <MapPin className="h-4 w-4" /> {incident.location}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between border-t-4 border-black border-dashed pt-4 mt-2">
                        <div className="flex items-center gap-2">
                          <button className="flex items-center gap-1.5 px-3 py-1 font-bold uppercase text-sm border-2 border-black bg-white shadow-[2px_2px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1 hover:bg-green-400" style={{ fontFamily: "'Bangers', cursive" }}>
                            <ArrowUp className="h-4 w-4" strokeWidth={3} /> {incident.upvotes} w
                          </button>
                          <button className="flex items-center gap-1.5 px-3 py-1 font-bold uppercase text-sm border-2 border-black bg-white shadow-[2px_2px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1 hover:bg-yellow-400" style={{ fontFamily: "'Bangers', cursive" }}>
                            <MessageSquare className="h-4 w-4" /> {incident.comments} chatter
                          </button>
                          <button className="flex items-center gap-1.5 px-3 py-1 font-bold uppercase text-sm border-2 border-black bg-white shadow-[2px_2px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1 hover:bg-blue-400" style={{ fontFamily: "'Bangers', cursive" }}>
                            <Share2 className="h-4 w-4" /> slide
                          </button>
                        </div>

                        <span className="text-xs font-bold uppercase bg-black text-white px-2 py-1" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                          {incident.isAnonymous
                            ? '🔒 anon flex'
                            : `spilled by ${incident.author}`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Emergency;
