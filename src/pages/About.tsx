import React from 'react';
import Navbar from '@/components/Navbar';
import { Globe, Shield, Lock, Users, Award, Zap, ArrowRight, Skull } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: Globe,
    title: 'global radar',
    description: 'track wtf is going on everywhere on a dynamic map. live updates, no cap.',
    color: 'text-blue-500',
    bg: 'bg-blue-400',
  },
  {
    icon: Shield,
    title: 'web3 backed',
    description: 'built on chain so nobody can delete or fake the receipts. pure facts.',
    color: 'text-yellow-500',
    bg: 'bg-yellow-400',
  },
  {
    icon: Lock,
    title: 'ghost mode',
    description: 'spill tea without getting doxxed. fully anon, fully encrypted.',
    color: 'text-purple-500',
    bg: 'bg-purple-500',
  },
  {
    icon: Zap,
    title: 'trending rn',
    description: 'algorithm tells you what’s popping off instantly. stay woke.',
    color: 'text-red-500',
    bg: 'bg-red-500',
  },
  {
    icon: Users,
    title: 'the squad',
    description: 'chatter, upvotes, downvotes. community decides what’s real or fake news.',
    color: 'text-green-500',
    bg: 'bg-green-400',
  },
  {
    icon: Award,
    title: 'get the bag',
    description: 'earn tokens just for dropping accurate alerts. flex your reputation.',
    color: 'text-orange-500',
    bg: 'bg-orange-400',
  },
];

const steps = [
  { n: '1', title: 'drop alert', desc: 'post what you see. add pics, location. anon or not.' },
  { n: '2', title: 'squad checks', desc: 'community votes if it’s cap or fact.' },
  { n: '3', title: 'on chain', desc: 'receipts stored forever on the blockchain.' },
  { n: '4', title: 'profit', desc: 'get tokens for being a real one.' },
];

const About = () => {
  return (
    <div className="min-h-screen bg-paper bg-mesh app-container lowercase">
      <Navbar />

      {/* ── Hero ── */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24 relative overflow-hidden">
        {/* decorative background stuff */}
        <div className="absolute top-10 left-10 text-red-500 opacity-20 transform -rotate-12 pointer-events-none">
          <Zap className="h-32 w-32" />
        </div>
        <div className="absolute bottom-10 right-10 text-blue-500 opacity-20 transform rotate-12 pointer-events-none">
          <Skull className="h-40 w-40" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto animate-slide-bottom">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white font-bold text-sm uppercase mb-8 border-4 border-black shadow-[4px_4px_0_#FFD60A] transform -rotate-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              <Zap className="h-4 w-4 text-yellow-400 fill-yellow-400" /> decentralized social alert network
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-black mb-6 leading-[0.85] uppercase ink-shadow-red" style={{ fontFamily: "'Bangers', cursive" }}>
              wtf is <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-yellow-500" style={{ WebkitTextStroke: '3px black' }}>
                trix-verse?
              </span>
            </h1>
            
            <p className="text-xl text-black font-bold mb-10 max-w-2xl mx-auto leading-relaxed bg-white border-4 border-black p-4 shadow-[4px_4px_0_rgba(10,10,10,1)] transform rotate-1">
              we are taking back the timeline. decentralized, uncensorable, and powered by the people. no suits, no algos hiding the truth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="btn-comic btn-comic-red text-2xl py-3 px-8 uppercase">
                drop an alert
              </button>
              <button className="btn-comic btn-comic-outline bg-white text-2xl py-3 px-8 uppercase">
                dig deeper
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-slide-bottom delay-150">
            {[
              { value: '50k+', label: 'squad' },
              { value: '120k+', label: 'drops' },
              { value: '98%', label: 'no cap rate' },
              { value: '180+', label: 'zones' },
            ].map(({ value, label }) => (
              <div key={label} className="comic-panel bg-yellow-400 p-6 transform hover:-translate-y-2 transition-transform">
                <p className="text-5xl font-black text-black uppercase" style={{ fontFamily: "'Bangers', cursive" }}>{value}</p>
                <p className="text-lg font-bold text-black uppercase bg-white border-2 border-black inline-block px-2 mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full slash-divider bg-black"></div>

      {/* ── Features ── */}
      <section className="py-20 bg-blue-500 halftone-yellow relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-black text-white uppercase mb-4 ink-shadow" style={{ fontFamily: "'Bangers', cursive" }}>the playbook</h2>
            <p className="text-xl font-bold text-black max-w-2xl mx-auto bg-white border-4 border-black p-3 shadow-[4px_4px_0_rgba(10,10,10,1)] transform -rotate-1">
              why trix is built different. check the stats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, description, bg }, idx) => (
              <div
                key={title}
                className="group comic-panel bg-white p-8 card-hover animate-slide-bottom relative overflow-hidden"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gray-100 rounded-bl-full -z-10 group-hover:scale-150 transition-transform"></div>
                
                <div className={cn('h-16 w-16 border-4 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0_rgba(10,10,10,1)] transform group-hover:rotate-12 transition-transform', bg)}>
                  <Icon className="h-8 w-8 text-black" strokeWidth={2.5} />
                </div>
                <h3 className="text-3xl font-black text-black uppercase mb-3" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>{title}</h3>
                <p className="text-lg font-bold text-black leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full slash-divider-up bg-black"></div>

      {/* ── How It Works ── */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-black text-black uppercase mb-4 ink-shadow-red" style={{ fontFamily: "'Bangers', cursive" }}>how we roll</h2>
            <p className="text-xl font-bold text-black max-w-xl mx-auto">4 steps to greatness.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map(({ n, title, desc }, idx) => (
              <div key={n} className="relative animate-slide-bottom" style={{ animationDelay: `${idx * 100}ms` }}>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%-10px)] w-[calc(100%+20px)] h-2 bg-black border-y-2 border-white border-dashed z-0" />
                )}
                <div className="text-center relative z-10">
                  <div className="inline-flex h-20 w-20 bg-red-500 border-4 border-black items-center justify-center text-white font-black text-4xl shadow-[6px_6px_0_rgba(10,10,10,1)] mb-6 transform hover:rotate-12 transition-transform" style={{ fontFamily: "'Bangers', cursive" }}>
                    {n}
                  </div>
                  <div className="bg-white comic-panel p-4 transform rotate-1 hover:-rotate-1 transition-transform">
                    <h3 className="font-black text-2xl text-black uppercase mb-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>{title}</h3>
                    <p className="text-sm font-bold text-black leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-red-500 halftone border-t-8 border-black text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <Zap className="h-[40rem] w-[40rem] text-black" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 z-10 bg-yellow-400 comic-panel-lg p-12 transform -rotate-1">
          <h2 className="text-6xl md:text-7xl font-black text-black uppercase mb-6 ink-shadow" style={{ fontFamily: "'Bangers', cursive" }}>join the revolution</h2>
          <p className="text-2xl font-bold text-black mb-10 max-w-2xl mx-auto bg-white border-4 border-black p-4">
            don't just consume the timeline. control it.
          </p>

          <button className="btn-comic btn-comic-blue text-3xl py-4 px-12 uppercase animate-wiggle inline-block">
            enter trix-verse <ArrowRight className="inline h-8 w-8 ml-2" strokeWidth={3} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
