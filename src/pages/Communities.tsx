import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { getCommunities, saveCommunity, seedInitialCommunities, Community } from '@/lib/communityService';
import { getCurrentUser } from '@/lib/authService';
import { Users, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const Communities = () => {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const user = getCurrentUser();

  const refreshCommunities = async () => {
    const list = await getCommunities();
    setCommunities(list);
  };

  useEffect(() => {
    seedInitialCommunities().then(() => refreshCommunities());
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Auth Required', { description: 'Jack in to create a squad.' });
      return;
    }
    
    if (name.length < 3) {
      toast.error('Too Short', { description: 'Squad name must be at least 3 letters.' });
      return;
    }

    const created = await saveCommunity(name, desc, user.handle);
    if (created) {
      toast.success('Squad Created!', { description: `c/${created.id} is now live.` });
      setName('');
      setDesc('');
      setShowCreate(false);
      await refreshCommunities();
    } else {
      toast.error('Error', { description: 'Failed to create squad' });
    }
  };

  return (
    <div className="min-h-screen bg-paper bg-noise font-sans text-black pb-24">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 pt-32">
        <div className="mb-8 border-b-8 border-black pb-4 flex justify-between items-end">
          <div>
            <h1 className="text-6xl font-black uppercase tracking-widest ink-shadow-yellow flex items-center gap-4" style={{ fontFamily: "'Bangers', cursive" }}>
              the squad <Users className="h-12 w-12 text-black" />
            </h1>
            <p className="text-xl font-bold uppercase mt-2">
              Find your people. Create your space.
            </p>
          </div>
          <button 
            onClick={() => {
              if (!user) toast.error('Jack in first to create a squad.');
              else setShowCreate(!showCreate);
            }}
            className="btn-comic btn-comic-red flex items-center gap-2 py-3 px-6 text-xl"
          >
            <Plus className="h-5 w-5" /> new squad
          </button>
        </div>

        {showCreate && (
          <form onSubmit={handleCreate} className="mb-12 comic-panel bg-white p-6 animate-pop-in">
            <h2 className="text-3xl font-black uppercase mb-4" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>Start a Community</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold uppercase mb-2">Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-3 border-4 border-black font-bold uppercase focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-gray-50"
                  placeholder="e.g. Pune Tech Bros"
                  maxLength={30}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase mb-2">Description</label>
                <textarea 
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  className="w-full h-24 p-3 border-4 border-black font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-gray-50 resize-none"
                  placeholder="What is this squad about?"
                  maxLength={150}
                  required
                />
              </div>
              <button type="submit" className="w-full btn-comic btn-comic-yellow py-3 text-xl">
                create
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {communities.map(c => (
            <Link 
              key={c.id} 
              to={`/communities/${c.id}`}
              className="block comic-panel bg-white transition-transform hover:-translate-y-2 hover:shadow-[8px_8px_0_rgba(10,10,10,1)]"
            >
              <div className={`h-24 ${c.bannerColor} border-b-4 border-black w-full halftone opacity-90`} />
              <div className="p-4">
                <h3 className="text-3xl font-black uppercase truncate" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                  c/{c.id}
                </h3>
                <p className="font-bold text-gray-700 my-2 h-12 overflow-hidden">{c.description}</p>
                <div className="flex justify-between items-center text-sm font-bold uppercase text-gray-500 pt-4 border-t-2 border-dashed border-gray-300">
                  <span>{c.memberCount} members</span>
                  <span>created by {c.creatorHandle}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Communities;
