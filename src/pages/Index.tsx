import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Map from '@/components/Map';
import TrendingSection from '@/components/TrendingSection';
import IncidentForm from '@/components/IncidentForm';
import Incident from '@/components/Incident';
import {
  Map as MapIcon, List, Ghost, Flame, Skull, Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

const recentIncidents = [
  {
    id: 1, type: 'fire', title: 'building acting like a campfire',
    description: 'yo huge fire at main st. mad fire trucks pulling up. avoid this area rn.',
    severity: 'emergency',
    timestamp: new Date().toISOString(),
    location: 'downtown ny',
    author: 'johndoe', isAnonymous: false,
    verified: true, upvotes: 42, downvotes: 3, comments: 12,
  },
  {
    id: 2, type: 'traffic', title: 'highway is literally a parking lot',
    description: '4 cars just kissed on i-95. traffic is cooked. gonna be stuck here for min 30 mins.',
    severity: 'warning',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    location: 'i-95 exit 12',
    author: '', isAnonymous: true,
    verified: false, upvotes: 18, downvotes: 1, comments: 5,
  },
];

const featuredSections = [
  {
    to: '/emergency',
    icon: <Flame className="h-10 w-10 text-black drop-shadow-[2px_2px_0_white]" />,
    bg: 'bg-red-500 halftone',
    title: 'oh snap',
    description: 'when things go sideways. track the chaos live.',
    cta: 'check the damage',
    tag: 'live',
  },
  {
    to: '/nowhere',
    icon: <Ghost className="h-10 w-10 text-black drop-shadow-[2px_2px_0_white]" />,
    bg: 'bg-blue-500 halftone',
    title: 'anon flex',
    description: 'spill tea without getting caught. total ghost mode.',
    cta: 'enter the void',
    tag: 'hush hush',
  },
];

const Index = () => {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [view, setView] = useState<'map' | 'list'>('map');

  return (
    <div className="min-h-screen bg-paper bg-mesh app-container lowercase">
      <Navbar />
      <IncidentForm isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />

      <main className="pt-28 pb-16">
        
        {/* hero section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 relative">
          {/* decorative web */}
          <div className="absolute top-0 right-0 w-64 h-64 web-bg opacity-30 pointer-events-none -z-10" />
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="animate-slide-bottom relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-400 border-2 border-black font-bold text-black shadow-[4px_4px_0_rgba(10,10,10,1)] mb-6 transform -rotate-2 hover:rotate-0 transition-transform">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-80" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600 border border-black" />
                </span>
                <span style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px', fontSize: '1.2rem' }}>live chaos radar</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-black leading-[0.85] mb-4 uppercase">
                welcome to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-blue-600 stroke-black" 
                      style={{ WebkitTextStroke: '2px black', textShadow: '6px 6px 0px #FFD60A' }}>
                  trix-verse
                </span>
              </h1>
              
              <p className="text-xl text-black font-bold max-w-lg mt-6 bg-white p-3 border-2 border-black shadow-[4px_4px_0_rgba(10,10,10,1)] rounded-lg">
                the only place you need to know wtf is going on in your city rn. no cap.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-end gap-4 animate-slide-left delay-100 relative z-10">
              <div className="flex bg-white border-4 border-black rounded-xl p-1 shadow-[4px_4px_0_rgba(10,10,10,1)]">
                <button
                  className={cn(
                    'px-4 py-2 rounded-lg flex items-center gap-2 font-bold transition-all text-lg border-2 border-transparent',
                    view === 'map' ? 'bg-yellow-400 border-black shadow-[2px_2px_0_rgba(10,10,10,1)]' : 'hover:bg-gray-100'
                  )}
                  style={{ fontFamily: "'Bangers', cursive" }}
                  onClick={() => setView('map')}
                >
                  <MapIcon className="h-5 w-5" /> map
                </button>
                <button
                  className={cn(
                    'px-4 py-2 rounded-lg flex items-center gap-2 font-bold transition-all text-lg border-2 border-transparent',
                    view === 'list' ? 'bg-blue-400 text-white border-black shadow-[2px_2px_0_rgba(10,10,10,1)]' : 'hover:bg-gray-100'
                  )}
                  style={{ fontFamily: "'Bangers', cursive" }}
                  onClick={() => setView('list')}
                >
                  <List className="h-5 w-5" /> feed
                </button>
              </div>

              <button
                className="btn-comic btn-comic-red text-xl py-3"
                onClick={() => setIsReportModalOpen(true)}
              >
                spill tea
              </button>
            </div>
          </div>
        </section>

        {/* marquee divider */}
        <div className="w-full border-y-4 border-black bg-yellow-400 py-3 mb-12 overflow-hidden flex shadow-[0_4px_0_rgba(10,10,10,1)] relative z-20">
          <div className="marquee-track flex items-center gap-8">
            {Array(8).fill('stay woke. stay safe.').map((text, i) => (
              <React.Fragment key={i}>
                <span className="text-3xl text-black" style={{ fontFamily: "'Bangers', cursive" }}>{text}</span>
                <Skull className="h-6 w-6 text-black" />
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* featured panels */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredSections.map(({ to, icon, bg, title, description, cta, tag }, i) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'group block comic-panel rounded-2xl overflow-hidden card-hover bg-white animate-pop-in',
                  `delay-${(i + 2) * 100}`
                )}
              >
                <div className={cn('h-32 flex items-center justify-center relative border-b-4 border-black', bg)}>
                  <div className="absolute top-3 left-3 bg-white border-2 border-black font-bold px-3 py-1 text-sm shadow-[2px_2px_0_rgba(10,10,10,1)] transform -rotate-3">
                    {tag}
                  </div>
                  <div className="group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                    {icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-4xl uppercase text-black mb-2" style={{ fontFamily: "'Bangers', cursive" }}>{title}</h3>
                  <p className="text-black font-medium text-lg mb-4">{description}</p>
                  <div className="inline-flex items-center text-lg font-bold bg-yellow-400 border-2 border-black px-4 py-1.5 shadow-[2px_2px_0_rgba(10,10,10,1)] group-hover:translate-x-2 transition-transform" style={{ fontFamily: "'Bangers', cursive" }}>
                    {cta} &rarr;
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* map / feed */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          {view === 'map' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-bottom delay-200">
              <div className="lg:col-span-2 h-[600px] comic-panel-lg rounded-3xl overflow-hidden bg-blue-50 relative">
                <Map />
                <div className="absolute top-4 right-4 bg-white border-4 border-black p-2 shadow-[4px_4px_0_rgba(10,10,10,1)] transform rotate-3">
                  <p className="font-bold text-xl uppercase text-red-500" style={{ fontFamily: "'Bangers', cursive" }}>live zone</p>
                </div>
              </div>
              <div className="comic-panel rounded-3xl overflow-hidden bg-white">
                <TrendingSection />
              </div>
            </div>
          ) : (
            <div className="animate-slide-bottom delay-200 bg-white comic-panel-lg p-6 rounded-3xl">
              <h2 className="text-4xl mb-6 flex items-center gap-3 uppercase" style={{ fontFamily: "'Bangers', cursive" }}>
                <Zap className="h-8 w-8 text-yellow-500 fill-yellow-500" />
                the feed
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recentIncidents.map((incident, index) => (
                  <div
                    key={incident.id}
                    className="animate-pop-in"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <Incident incident={incident} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t-4 border-black bg-white py-12 mt-12 halftone-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-10 w-10 bg-red-500 border-2 border-black flex items-center justify-center transform -rotate-12">
              <Zap className="h-6 w-6 text-yellow-400 fill-yellow-400" />
            </div>
            <span className="text-4xl font-black uppercase text-black" style={{ fontFamily: "'Bangers', cursive" }}>
              trix
            </span>
          </div>
          <p className="font-bold text-lg mb-6">no cap. stay safe out there.</p>
          <div className="flex justify-center gap-6">
            {['rules', 'privacy', 'slide into dms'].map(item => (
              <a key={item} href="#" className="font-bold text-lg hover:text-red-500 hover:underline hover-underline decoration-4 underline-offset-4">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
