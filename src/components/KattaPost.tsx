import React, { useState } from 'react';
import { Share2, Flag, Flame, Skull, Zap } from 'lucide-react';
import { KattaPost as KattaPostType, voteKattaPost, reportKattaPost } from '@/lib/kattaService';
import { toggleFollow, isFollowing, getCurrentUser } from '@/lib/authService';
import NewspaperExportModal from './NewspaperExportModal';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Props {
  post: KattaPostType;
  onUpdate: () => void;
  isTrending?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  tea: 'bg-orange-400',
  rant: 'bg-red-500',
  poll: 'bg-blue-400',
  confession: 'bg-purple-400',
  psa: 'bg-yellow-400',
};

const KattaPost = ({ post, onUpdate, isTrending }: Props) => {
  const [showExport, setShowExport] = useState(false);
  const [voted, setVoted] = useState<'w' | 'l' | null>(null);
  const user = getCurrentUser();
  const [following, setFollowing] = useState(isFollowing(post.handle));

  const handleVote = async (type: 'w' | 'l') => {
    if (!user) {
      toast.error('Auth Required', { description: 'You must be jacked in to vote.' });
      return;
    }
    if (voted) return; // Prevent multiple votes per session in UI
    
    // Optimistic UI update
    setVoted(type);
    if (type === 'w') {
      const el = document.getElementById(`w-btn-${post.id}`);
      el?.classList.add('animate-bounce');
      setTimeout(() => el?.classList.remove('animate-bounce'), 1000);
    }

    await voteKattaPost(post.id, type);
    onUpdate();
  };

  const handleReport = async () => {
    await reportKattaPost(post.id);
    toast.success('Reported', { description: 'The squad will look into it.' });
    onUpdate();
  };

  const handleFollow = async () => {
    if (!user) {
      toast.error('Auth Required', { description: 'You must be jacked in to follow users.' });
      return;
    }
    
    // Optimistic UI update
    setFollowing(!following);
    toast.success(!following ? `Following ${post.handle}` : `Unfollowed ${post.handle}`);
    
    await toggleFollow(post.handle);
    onUpdate();
  };

  if (post.isHidden) return null;

  return (
    <>
      <div className={cn(
        "relative w-full p-4 comic-panel bg-white transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_rgba(10,10,10,1)]",
        isTrending ? "border-[6px] border-black shadow-[6px_6px_0_rgba(10,10,10,1)] bg-yellow-50" : ""
      )}>
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-black text-lg tracking-wide uppercase text-black" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
                {post.handle}
              </span>
              {(!user || user.handle !== post.handle) && (
                <button
                  onClick={handleFollow}
                  className={cn(
                    "px-2 py-0.5 text-xs font-bold uppercase border-2 border-black transition-colors",
                    following ? "bg-black text-white" : "bg-white hover:bg-yellow-400 text-black"
                  )}
                >
                  {following ? 'following' : 'follow'}
                </button>
              )}
              <span className={cn("px-2 py-0.5 text-xs font-bold uppercase border-2 border-black", CATEGORY_COLORS[post.category] || 'bg-gray-200')}>
                {post.category}
              </span>
              {isTrending && (
                <span className="px-2 py-0.5 text-xs font-bold uppercase bg-red-500 text-white border-2 border-black animate-pulse">
                  ekdum fadu 🔥
                </span>
              )}
            </div>
            <div className="flex gap-2 text-xs font-bold text-gray-500 uppercase mt-1">
              <span>{post.areaTag}</span>
              {post.collegeTag && <span>• {post.collegeTag}</span>}
              <span>• {Math.floor((Date.now() - new Date(post.createdAt).getTime()) / 60000)}m ago</span>
            </div>
          </div>
          <button 
            onClick={handleReport}
            className="text-gray-400 hover:text-red-500 transition-colors"
            title="Report this post"
          >
            <Flag className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <p className="text-xl font-bold leading-tight mb-4 whitespace-pre-wrap word-break break-words">
          {post.content}
        </p>

        {/* Footer Actions */}
        <div className="flex justify-between items-center border-t-2 border-dashed border-gray-300 pt-3 mt-2">
          <div className="flex gap-3">
            <button
              id={`w-btn-${post.id}`}
              onClick={() => handleVote('w')}
              disabled={voted !== null}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1 border-2 border-black font-bold uppercase transition-transform",
                voted === 'w' ? "bg-green-400 text-black translate-y-0.5" : "bg-white hover:bg-green-400"
              )}
            >
              <Flame className="h-4 w-4" /> <span className="pt-0.5">W ({post.wCount})</span>
            </button>
            <button
              onClick={() => handleVote('l')}
              disabled={voted !== null}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1 border-2 border-black font-bold uppercase transition-transform",
                voted === 'l' ? "bg-red-400 text-black translate-y-0.5" : "bg-white hover:bg-red-400"
              )}
            >
              <Skull className="h-4 w-4" /> <span className="pt-0.5">L ({post.lCount})</span>
            </button>
          </div>
          
          <button
            onClick={() => setShowExport(true)}
            className="flex items-center gap-1.5 px-3 py-1 border-2 border-black font-bold uppercase bg-yellow-400 hover:bg-yellow-500 transition-colors"
          >
            <Zap className="h-4 w-4 text-black fill-black" /> <span className="pt-0.5 hidden sm:inline-block">trix it!</span>
          </button>
        </div>
      </div>

      {showExport && (
        <NewspaperExportModal post={post} onClose={() => setShowExport(false)} />
      )}
    </>
  );
};

export default KattaPost;
