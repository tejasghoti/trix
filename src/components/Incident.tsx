import React, { useState } from 'react';
import { Sparkles, MapPin, MessageSquare, Shield, Skull } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IncidentProps {
  incident: {
    id: number;
    type: string;
    title: string;
    description: string;
    severity: string;
    timestamp: string;
    location?: string;
    author?: string;
    isAnonymous?: boolean;
    verified?: boolean;
    upvotes?: number;
    downvotes?: number;
    comments?: number;
  };
}

const getTimeAgo = (ts: string) => {
  const diff = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
  if (diff < 1) return 'literally rn';
  if (diff < 60) return `${diff}m ago`;
  return `${Math.floor(diff / 60)}h ago`;
};

const typeConfig: Record<string, { emoji: string; bg: string }> = {
  fire:       { emoji: '🔥', bg: 'bg-red-500' },
  flood:      { emoji: '💧', bg: 'bg-blue-500' },
  traffic:    { emoji: '🚗', bg: 'bg-purple-500' },
  weather:    { emoji: '⛈️', bg: 'bg-blue-400' },
  earthquake: { emoji: '🌋', bg: 'bg-orange-600' },
  default:    { emoji: '💀', bg: 'bg-yellow-400' },
};

const severityConfig: Record<string, { label: string; cls: string }> = {
  emergency: { label: 'code red', cls: 'bg-red-500 text-white' },
  warning:   { label: 'yikes',    cls: 'bg-yellow-400 text-black' },
  info:      { label: 'fyi',      cls: 'bg-blue-400 text-white' },
};

const Incident = ({ incident }: IncidentProps) => {
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);
  const tc = typeConfig[incident.type] ?? typeConfig.default;
  const sc = severityConfig[incident.severity] ?? severityConfig.info;

  return (
    <div className={cn(
      'comic-panel bg-white p-5 card-hover relative'
    )}>
      {/* decorative tape */}
      <div className="absolute -top-3 left-4 w-12 h-6 bg-yellow-200 opacity-80 transform -rotate-6 mix-blend-multiply border-2 border-dashed border-gray-400 z-10"></div>
      
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className={cn(
          'w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0 border-4 border-black shadow-[4px_4px_0_rgba(10,10,10,1)] transform -rotate-6',
          tc.bg
        )}>
          {tc.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <h3 className="font-bold text-2xl text-black leading-tight uppercase" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              {incident.title}
            </h3>
          </div>
          <div className="flex items-center flex-wrap gap-2 mt-2">
            <span className={cn('text-sm font-bold uppercase tracking-wider px-3 py-0.5 border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] transform -rotate-2', sc.cls)} style={{ fontFamily: "'Bangers', cursive" }}>
              {sc.label}
            </span>
            {incident.verified && (
              <span className="text-xs font-bold text-green-700 bg-green-400 px-2 py-0.5 border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] uppercase transform rotate-2">
                no cap
              </span>
            )}
            <span className="text-xs font-bold bg-gray-200 border-2 border-black px-2 py-0.5">{getTimeAgo(incident.timestamp)}</span>
          </div>
        </div>
      </div>

      <p className="text-base text-black font-bold mb-4 leading-relaxed bg-gray-50 border-2 border-black p-3 halftone-sm">
        {incident.description}
      </p>

      {incident.location && (
        <div className="flex items-center gap-2 text-sm font-bold text-black mb-4 bg-yellow-100 border-2 border-black px-3 py-1.5 w-max transform rotate-1">
          <MapPin className="h-4 w-4" />
          {incident.location}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t-4 border-black border-dashed">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setVoted(voted === 'up' ? null : 'up')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 font-bold uppercase text-sm border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1',
              voted === 'up' ? 'bg-green-400' : 'bg-white'
            )}
            style={{ fontFamily: "'Bangers', cursive" }}
          >
            🔥 {(incident.upvotes ?? 0) + (voted === 'up' ? 1 : 0)} w
          </button>

          <button
            onClick={() => setVoted(voted === 'down' ? null : 'down')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 font-bold uppercase text-sm border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1',
              voted === 'down' ? 'bg-red-400' : 'bg-white'
            )}
            style={{ fontFamily: "'Bangers', cursive" }}
          >
            💀 {(incident.downvotes ?? 0) + (voted === 'down' ? 1 : 0)} l
          </button>

          <button className="flex items-center gap-1.5 px-3 py-1.5 font-bold text-sm bg-white border-2 border-black shadow-[2px_2px_0_rgba(10,10,10,1)] transition-transform hover:-translate-y-1" style={{ fontFamily: "'Bangers', cursive" }}>
            <MessageSquare className="h-4 w-4" />
            {incident.comments ?? 0}
          </button>
        </div>

        <span className="text-xs font-bold bg-black text-white px-2 py-1 uppercase" style={{ fontFamily: "'Bangers', cursive" }}>
          {incident.isAnonymous ? (
            <span className="flex items-center gap-1">
              <Shield className="h-3 w-3" /> anon
            </span>
          ) : (
            `by ${incident.author || 'ghost'}`
          )}
        </span>
      </div>
    </div>
  );
};

export default Incident;
