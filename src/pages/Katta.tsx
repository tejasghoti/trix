import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import KattaPost from '@/components/KattaPost';
import TrendingTags from '@/components/TrendingTags';
import { 
  getKattaPosts, 
  saveKattaPost, 
  getTrendingPosts, 
  getTrendingHashtags,
  seedInitialKattaPosts, 
  KattaPost as KattaPostType,
  PostCategory
} from '@/lib/kattaService';
import { getCurrentUser } from '@/lib/authService';
import { PUNE_DATA } from '@/lib/pune';
import { SUPPORTED_CITIES, getStoredCity } from '@/components/CitySwitcher';
import { Flame, Send, MessageCircle, Globe, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const Katta = () => {
  const [activeCity, setActiveCity] = useState(getStoredCity());
  const [posts, setPosts] = useState<KattaPostType[]>([]);
  const [trending, setTrending] = useState<KattaPostType[]>([]);
  const [trendingTags, setTrendingTags] = useState<string[]>([]);
  
  const [feedType, setFeedType] = useState<'global' | 'following'>('global');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const user = getCurrentUser();
  
  // Composer state
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<PostCategory>('tea');
  const [area, setArea] = useState(PUNE_DATA.areaTags[0]);
  const [college, setCollege] = useState('');
  
  const refreshFeed = async () => {
    const all = await getKattaPosts();
    // Filter for current city
    const cityPosts = all.filter(p => p.city === activeCity.id);
    setPosts(cityPosts);
    setTrending(getTrendingPosts(cityPosts));
    setTrendingTags(getTrendingHashtags(cityPosts));
  };

  useEffect(() => {
    seedInitialKattaPosts().then(() => refreshFeed());

    const handleCityChange = () => {
      setActiveCity(getStoredCity());
    };
    window.addEventListener('city_changed', handleCityChange);
    return () => window.removeEventListener('city_changed', handleCityChange);
  }, []);

  useEffect(() => {
    refreshFeed();
    // reset composer tags if city changes to something other than pune
    if (activeCity.id !== 'pune') {
      setArea('Downtown'); // fallback generic
      setCollege('');
    } else {
      setArea(PUNE_DATA.areaTags[0]);
    }
  }, [activeCity]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Auth Required', { description: 'Jack in to drop some tea.' });
      return;
    }
    if (!content.trim()) return;
    if (content.length > 280) return;

    await saveKattaPost(content, category, area, college || undefined, activeCity.id);
    setContent('');
    toast.success(PUNE_DATA.flavorText.postSubmitted);
    await refreshFeed();
  };

  // Filter logic
  const filteredPosts = posts.filter(p => {
    let match = true;
    if (feedType === 'following') {
      match = user ? user.following.includes(p.handle) : false;
    }
    if (selectedTag && match) {
      match = p.hashtags?.includes(selectedTag) || false;
    }
    return match;
  });

  return (
    <div className="min-h-screen bg-paper bg-noise font-sans text-black pb-24">
      <Navbar />
      
      <main className="max-w-2xl mx-auto px-4 pt-32">
        {/* Header */}
        <div className="mb-8 border-b-8 border-black pb-4 flex items-center justify-between">
          <div>
            <h1 className="text-6xl font-black uppercase tracking-widest ink-shadow-yellow" style={{ fontFamily: "'Bangers', cursive" }}>
              the katta
            </h1>
            <p className="text-xl font-bold uppercase mt-2 flex items-center gap-2">
              <span className="bg-black text-white px-2">📍 {activeCity.name}</span>
              Spill the tea.
            </p>
          </div>
          <MessageCircle className="h-16 w-16 text-orange-500" />
        </div>

        {/* Composer */}
        <form onSubmit={handleSubmit} className="mb-8 comic-panel bg-white p-4">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder={user ? "What's the word on the street? Use #hashtags!" : "You need to login to post."}
            disabled={!user}
            className="w-full h-24 p-3 border-4 border-black text-lg font-bold resize-none focus:outline-none focus:ring-4 focus:ring-yellow-400 mb-2 disabled:bg-gray-100 disabled:text-gray-400"
            maxLength={280}
          />
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold uppercase text-gray-500">
              {280 - content.length} chars left
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Vibe</label>
              <select 
                value={category} 
                disabled={!user}
                onChange={(e) => setCategory(e.target.value as PostCategory)}
                className="w-full p-2 border-4 border-black font-bold uppercase bg-gray-100 disabled:opacity-50"
              >
                <option value="tea">Tea ☕</option>
                <option value="rant">Rant 🔥</option>
                <option value="poll">W or L? ⚖️</option>
                <option value="confession">Confession 🕶️</option>
                <option value="psa">PSA 📣</option>
              </select>
            </div>
            
            {activeCity.id === 'pune' ? (
              <div>
                <label className="block text-xs font-bold uppercase mb-1">Area</label>
                <select 
                  value={area} 
                  disabled={!user}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full p-2 border-4 border-black font-bold uppercase bg-gray-100 disabled:opacity-50"
                >
                  {PUNE_DATA.areaTags.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold uppercase mb-1">Area</label>
                <input 
                  type="text"
                  value={area}
                  disabled={!user}
                  onChange={e => setArea(e.target.value)}
                  className="w-full p-2 border-4 border-black font-bold uppercase bg-gray-100 disabled:opacity-50"
                  placeholder="Enter Area"
                  required
                />
              </div>
            )}
            
            {activeCity.id === 'pune' && (
              <div className="col-span-2">
                <label className="block text-xs font-bold uppercase mb-1">College (Optional)</label>
                <select 
                  value={college} 
                  disabled={!user}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full p-2 border-4 border-black font-bold uppercase bg-gray-100 disabled:opacity-50"
                >
                  <option value="">None</option>
                  {PUNE_DATA.collegeTags.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            )}
          </div>

          {user ? (
            <button 
              type="submit"
              disabled={!content.trim()}
              className="w-full btn-comic btn-comic-yellow flex items-center justify-center gap-2 py-3 text-xl disabled:opacity-50"
            >
              <Send className="h-5 w-5" /> drop it
            </button>
          ) : (
            <Link to="/auth" className="w-full btn-comic btn-comic-red flex items-center justify-center gap-2 py-3 text-xl">
              join the squad to post
            </Link>
          )}
        </form>

        <TrendingTags tags={trendingTags} selectedTag={selectedTag} onSelectTag={setSelectedTag} />

        {/* Trending Section */}
        {trending.length > 0 && !selectedTag && feedType === 'global' && (
          <div className="mb-12">
            <h2 className="text-3xl font-black uppercase mb-4 flex items-center gap-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              <Flame className="h-8 w-8 text-red-500" fill="currentColor" /> trending katta
            </h2>
            <div className="space-y-4">
              {trending.map(post => (
                <KattaPost key={`trend-${post.id}`} post={post} onUpdate={refreshFeed} isTrending />
              ))}
            </div>
          </div>
        )}

        {/* Feed List */}
        <div>
          <div className="flex items-center gap-4 mb-4 border-b-4 border-black pb-2">
            <h2 className="text-3xl font-black uppercase" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
              latest tea
            </h2>
            <div className="flex gap-2 ml-auto">
              <button 
                onClick={() => setFeedType('global')}
                className={cn(
                  "px-3 py-1 font-bold uppercase border-2 flex items-center gap-1",
                  feedType === 'global' ? "bg-black text-white border-black" : "bg-white border-black text-black hover:bg-gray-100"
                )}
              >
                <Globe className="h-4 w-4" /> Global
              </button>
              <button 
                onClick={() => {
                  if (!user) {
                    toast.error('Auth Required', { description: 'Jack in to see followed users.' });
                    return;
                  }
                  setFeedType('following');
                }}
                className={cn(
                  "px-3 py-1 font-bold uppercase border-2 flex items-center gap-1",
                  feedType === 'following' ? "bg-black text-white border-black" : "bg-white border-black text-black hover:bg-gray-100"
                )}
              >
                <UserCheck className="h-4 w-4" /> Following
              </button>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center p-12 border-4 border-black border-dashed bg-white">
              <p className="text-2xl font-bold uppercase">
                {feedType === 'following' 
                  ? "You aren't following anyone who has posted yet." 
                  : selectedTag 
                    ? `No posts found for ${selectedTag}` 
                    : PUNE_DATA.flavorText.emptyFeed}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredPosts.map(post => (
                <KattaPost key={post.id} post={post} onUpdate={refreshFeed} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Katta;
