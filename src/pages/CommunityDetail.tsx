import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import KattaPost from '@/components/KattaPost';
import { useParams, Link } from 'react-router-dom';
import { getCommunities } from '@/lib/communityService';
import { getKattaPosts, saveKattaPost, KattaPost as KattaPostType, PostCategory } from '@/lib/kattaService';
import { getCurrentUser } from '@/lib/authService';
import { ArrowLeft, Send } from 'lucide-react';
import { toast } from 'sonner';

const CommunityDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [community, setCommunity] = useState(() => getCommunities().find(c => c.id === id));
  const [posts, setPosts] = useState<KattaPostType[]>([]);
  const user = getCurrentUser();

  const [content, setContent] = useState('');
  const [category, setCategory] = useState<PostCategory>('tea');

  const refreshFeed = () => {
    const all = getKattaPosts();
    setPosts(all.filter(p => p.communityId === id));
  };

  useEffect(() => {
    refreshFeed();
  }, [id]);

  if (!community) {
    return (
      <div className="min-h-screen bg-paper bg-noise flex items-center justify-center">
        <div className="comic-panel bg-white p-8 text-center">
          <h1 className="text-4xl font-black uppercase mb-4" style={{ fontFamily: "'Bangers', cursive" }}>Squad Not Found</h1>
          <Link to="/communities" className="btn-comic btn-comic-yellow px-6 py-2">go back</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Auth Required', { description: 'Jack in to drop some tea.' });
      return;
    }
    if (!content.trim()) return;

    saveKattaPost(
      content, 
      category, 
      `c/${community.id}`, // use areaTag field for community tag
      undefined, 
      user.city, 
      undefined, 
      0, 
      community.id
    );
    setContent('');
    toast.success('Posted to ' + community.name);
    refreshFeed();
  };

  return (
    <div className="min-h-screen bg-paper bg-noise font-sans text-black pb-24">
      <Navbar />
      
      <main className="max-w-2xl mx-auto px-4 pt-24">
        <Link to="/communities" className="inline-flex items-center gap-2 font-bold uppercase mb-4 hover-underline">
          <ArrowLeft className="h-4 w-4" /> back to squads
        </Link>
        
        <div className={`comic-panel ${community.bannerColor} p-6 mb-8 text-white shadow-[8px_8px_0_rgba(10,10,10,1)]`}>
          <h1 className="text-5xl font-black uppercase tracking-widest ink-shadow-yellow text-black" style={{ fontFamily: "'Bangers', cursive" }}>
            c/{community.id}
          </h1>
          <p className="text-xl font-bold uppercase mt-2 text-black bg-white inline-block px-2 border-2 border-black">
            {community.name}
          </p>
          <p className="font-bold mt-4 text-black bg-white/80 p-2 border-2 border-black inline-block">
            {community.description}
          </p>
        </div>

        {/* Composer */}
        <form onSubmit={handleSubmit} className="mb-8 comic-panel bg-white p-4">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder={user ? `Post in c/${community.id}...` : "You need to login to post."}
            disabled={!user}
            className="w-full h-24 p-3 border-4 border-black text-lg font-bold resize-none focus:outline-none focus:ring-4 focus:ring-yellow-400 mb-2 disabled:bg-gray-100 disabled:text-gray-400"
            maxLength={280}
          />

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
          </div>

          {user ? (
            <button 
              type="submit"
              disabled={!content.trim()}
              className="w-full btn-comic btn-comic-yellow flex items-center justify-center gap-2 py-3 text-xl disabled:opacity-50"
            >
              <Send className="h-5 w-5" /> drop it in squad
            </button>
          ) : (
            <Link to="/auth" className="w-full btn-comic btn-comic-red flex items-center justify-center gap-2 py-3 text-xl">
              join the squad to post
            </Link>
          )}
        </form>

        {/* Feed List */}
        <div>
          {posts.length === 0 ? (
            <div className="text-center p-12 border-4 border-black border-dashed bg-white">
              <p className="text-2xl font-bold uppercase">It's quiet in here. Too quiet.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map(post => (
                <KattaPost key={post.id} post={post} onUpdate={refreshFeed} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CommunityDetail;
