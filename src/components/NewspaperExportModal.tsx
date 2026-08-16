import React, { useRef, useState, useEffect } from 'react';
import { X, Download, Share2, Loader2, Zap } from 'lucide-react';
import html2canvas from 'html2canvas';
import { KattaPost } from '@/lib/kattaService';
import { cn } from '@/lib/utils';

interface Props {
  post: KattaPost;
  onClose: () => void;
}

const NewspaperExportModal = ({ post, onClose }: Props) => {
  const [theme, setTheme] = useState<'bugle' | 'prophet'>('bugle');
  const [isExporting, setIsExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('trix_newspaper_theme');
    if (saved === 'bugle' || saved === 'prophet') {
      setTheme(saved);
    }
  }, []);

  const handleThemeChange = (t: 'bugle' | 'prophet') => {
    setTheme(t);
    localStorage.setItem('trix_newspaper_theme', t);
  };

  const handleExport = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2, // high res for instagram stories
        useCORS: true,
        backgroundColor: null,
      });

      canvas.toBlob((blob) => {
        if (!blob) return;
        
        // Try native share API first (mobile)
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [new File([blob], 'katta.png', { type: 'image/png' })] })) {
          navigator.share({
            title: 'Spilled on TRIX Katta',
            files: [new File([blob], 'katta.png', { type: 'image/png' })]
          }).catch(() => downloadBlob(blob));
        } else {
          downloadBlob(blob);
        }
      }, 'image/png');
    } catch (err) {
      console.error(err);
    } finally {
      setIsExporting(false);
    }
  };

  const downloadBlob = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `katta-${post.id}.png`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Auto-generate a punchy headline from the first 8 words
  const words = post.content.split(' ');
  const headline = words.slice(0, 8).join(' ') + (words.length > 8 ? '...' : '');

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-paper border-4 border-black comic-panel-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-black uppercase text-black" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
            share the tea
          </h2>
          <button onClick={onClose} className="p-2 border-2 border-black bg-white hover:bg-red-500 hover:text-white transition-colors shadow-[2px_2px_0_rgba(10,10,10,1)]">
            <X className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>

        {/* Theme Toggle */}
        <div className="flex gap-4 mb-6 border-4 border-black p-2 bg-gray-100">
          <button
            onClick={() => handleThemeChange('bugle')}
            className={cn(
              "flex-1 py-2 font-bold uppercase border-2 border-transparent transition-all",
              theme === 'bugle' ? 'bg-red-500 text-white border-black shadow-[2px_2px_0_rgba(10,10,10,1)]' : 'hover:border-black'
            )}
            style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
          >
            The Bugle
          </button>
          <button
            onClick={() => handleThemeChange('prophet')}
            className={cn(
              "flex-1 py-2 font-bold uppercase border-2 border-transparent transition-all",
              theme === 'prophet' ? 'bg-[#3b2f2f] text-[#f4ecd8] border-black shadow-[2px_2px_0_rgba(10,10,10,1)]' : 'hover:border-black'
            )}
            style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
          >
            The Prophet
          </button>
        </div>

        {/* Preview Area (The hidden/visible node to be captured) */}
        <div className="flex justify-center mb-6 overflow-hidden">
          <div 
            ref={cardRef}
            className={cn(
              "w-[1080px] h-[1920px] origin-top-left flex flex-col p-16 torn-edge relative overflow-hidden",
              theme === 'bugle' ? 'theme-bugle border-8 border-black' : 'theme-prophet border-[12px] border-[#3b2f2f]'
            )}
            style={{ transform: 'scale(0.35)', marginBottom: '-1240px' }} // visually scale down for preview but keep DOM large for high-res export
          >
            {/* The Bugle Theme */}
            {theme === 'bugle' && (
              <>
                <div className="absolute inset-0 halftone opacity-20 pointer-events-none"></div>
                <div className="w-full h-8 bg-red-600 mb-8 border-y-4 border-black"></div>
                <div className="text-center border-b-8 border-black pb-8 mb-12">
                  <h1 className="theme-bugle-masthead text-[140px] leading-none uppercase text-black mb-4 ink-shadow-red" style={{ transform: 'scaleY(1.2)' }}>
                    THE PUNE BUGLE
                  </h1>
                  <div className="flex justify-between items-center border-y-4 border-black py-4 uppercase font-bold text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <span>PUNE'S ONLY TRUSTWORTHY UNTRUSTWORTHY SOURCE</span>
                    <span>{post.city.toUpperCase()} EDITION</span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <h2 className="theme-bugle-subhead text-[100px] leading-[0.9] uppercase text-black mb-8 border-b-4 border-black pb-8" style={{ textShadow: '4px 4px 0 #FFD60A' }}>
                    {headline}
                  </h2>
                  <div className="flex gap-12 flex-1">
                    <div className="w-2/3 border-r-4 border-black pr-12">
                      <p className="text-4xl font-bold leading-relaxed whitespace-pre-wrap break-words" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {post.content}
                      </p>
                    </div>
                    <div className="w-1/3 flex flex-col gap-8">
                      <div className="bg-yellow-400 border-4 border-black p-8 shadow-[8px_8px_0_rgba(10,10,10,1)] transform rotate-2">
                        <p className="text-2xl font-bold uppercase mb-4" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '2px' }}>Reporter</p>
                        <p className="text-4xl font-black uppercase text-red-600 break-words">{post.handle}</p>
                        <p className="text-xl font-bold mt-2">Katta Correspondent</p>
                      </div>
                      
                      <div className="border-4 border-black p-8 relative overflow-hidden">
                        <div className="absolute inset-0 speed-lines opacity-10"></div>
                        <p className="text-2xl font-bold uppercase mb-4" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '2px' }}>Filed From</p>
                        <p className="text-4xl font-black uppercase bg-black text-white p-2 inline-block transform -rotate-1">{post.areaTag}</p>
                      </div>

                      <div className="border-4 border-black p-8 bg-gray-100">
                        <p className="text-2xl font-bold uppercase mb-6 text-center" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '2px' }}>Public Reaction</p>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-5xl">🔥</span>
                          <span className="text-6xl font-black" style={{ fontFamily: "'Bangers', cursive" }}>{post.wCount}</span>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t-4 border-black border-dashed">
                          <span className="text-5xl">💀</span>
                          <span className="text-6xl font-black" style={{ fontFamily: "'Bangers', cursive" }}>{post.lCount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t-8 border-black flex justify-between items-center text-3xl font-bold uppercase" style={{ fontFamily: "'Bangers', cursive" }}>
                  <span className="flex items-center gap-2"><span className="text-red-500">tr</span><span className="text-blue-500">ix</span> katta</span>
                  <span>scan to spill more tea</span>
                </div>
              </>
            )}

            {/* The Prophet Theme */}
            {theme === 'prophet' && (
              <>
                <div className="text-center border-b-[8px] border-double border-[#3b2f2f] pb-8 mb-12 relative">
                  <h1 className="theme-prophet-masthead text-[130px] leading-none mb-6">
                    The Pune Prophet
                  </h1>
                  <div className="flex justify-between items-center border-y-4 border-[#3b2f2f] py-4 uppercase font-bold text-2xl tracking-widest theme-prophet-body">
                    <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <span>THE WIZARDING WORLD'S VOICE IN {post.city.toUpperCase()}</span>
                    <span>1 SICKLE</span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col px-12">
                  <h2 className="theme-prophet-body text-[110px] leading-[0.9] font-extrabold text-center mb-12 border-b-2 border-[#3b2f2f] pb-12">
                    {headline.toUpperCase()}
                  </h2>
                  <div className="flex gap-16 flex-1">
                    <div className="w-2/3 border-r-[3px] border-[#3b2f2f] pr-16 text-justify" style={{ textJustify: 'inter-character' }}>
                      <p className="theme-prophet-body text-[42px] leading-snug font-semibold whitespace-pre-wrap">
                        <span className="text-[120px] leading-[0.8] float-left mr-4 mt-2 font-bold">{post.content.charAt(0).toUpperCase()}</span>
                        {post.content.slice(1)}
                      </p>
                    </div>
                    <div className="w-1/3 flex flex-col gap-12">
                      <div className="border-[3px] border-[#3b2f2f] p-8 text-center bg-[#eaddc5]">
                        <p className="theme-prophet-body text-2xl uppercase tracking-widest mb-4 font-bold border-b-2 border-[#3b2f2f] pb-2">Owl Post From</p>
                        <p className="theme-prophet-body text-4xl font-extrabold mt-4 break-words">{post.handle}</p>
                      </div>
                      
                      <div className="text-center">
                        <p className="theme-prophet-body text-2xl uppercase tracking-widest mb-2 font-bold">Location</p>
                        <p className="theme-prophet-masthead text-5xl">{post.areaTag}</p>
                      </div>

                      <div className="mt-auto border-t-[3px] border-[#3b2f2f] pt-8 text-center">
                        <p className="theme-prophet-body text-2xl uppercase tracking-widest mb-6 font-bold">Wizarding Consensus</p>
                        <div className="text-4xl font-bold theme-prophet-body mb-4 flex justify-between px-8">
                          <span>Approve</span>
                          <span>{post.wCount}</span>
                        </div>
                        <div className="text-4xl font-bold theme-prophet-body flex justify-between px-8">
                          <span>Condemn</span>
                          <span>{post.lCount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t-[8px] border-double border-[#3b2f2f] text-center text-3xl font-bold tracking-widest theme-prophet-body">
                  TRIX KATTA NETWORK
                </div>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full flex justify-center items-center gap-2 btn-comic btn-comic-yellow text-2xl py-4 uppercase"
        >
          {isExporting ? <Loader2 className="animate-spin h-6 w-6" /> : <Zap className="h-6 w-6 text-black fill-black" />}
          {isExporting ? 'printing...' : 'trix it to story!'}
        </button>
      </div>
    </div>
  );
};

export default NewspaperExportModal;
