import { supabase } from './supabaseClient';
import { PUNE_DATA } from './pune';
import { getCurrentUser, generatePseudonym } from './authService';

export type PostCategory = 'tea' | 'rant' | 'poll' | 'confession' | 'psa';

export interface KattaPost {
  id: string;
  handle: string;
  city: string;
  areaTag: string;
  collegeTag?: string;
  category: PostCategory;
  content: string;
  wCount: number;
  lCount: number;
  replyTo?: string;
  threadDepth: number;
  isHidden: boolean;
  createdAt: string;
  reportCount: number;
  hashtags?: string[];
  communityId?: string;
}

export const extractHashtags = (content: string): string[] => {
  const matches = content.match(/#[a-zA-Z0-9_]+/g);
  return matches ? matches.map(tag => tag.toLowerCase()) : [];
};

// Map DB snake_case columns to camelCase object
const mapPost = (row: any): KattaPost => ({
  id: row.id,
  handle: row.handle,
  city: row.city,
  areaTag: row.area_tag,
  collegeTag: row.college_tag,
  category: row.category,
  content: row.content,
  wCount: row.w_count,
  lCount: row.l_count,
  replyTo: row.reply_to,
  threadDepth: row.thread_depth,
  isHidden: row.is_hidden,
  createdAt: row.created_at,
  reportCount: row.report_count,
  hashtags: row.hashtags,
  communityId: row.community_id
});

export const getKattaPosts = async (): Promise<KattaPost[]> => {
  const { data, error } = await supabase
    .from('katta_posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
  return data.map(mapPost);
};

export const saveKattaPost = async (
  content: string,
  category: PostCategory,
  areaTag: string,
  collegeTag?: string,
  city: string = 'pune',
  replyTo?: string,
  threadDepth: number = 0,
  communityId?: string
): Promise<KattaPost | null> => {
  const user = getCurrentUser();
  const handle = user ? user.handle : generatePseudonym();
  
  const { data, error } = await supabase
    .from('katta_posts')
    .insert([{
      handle,
      city,
      area_tag: areaTag,
      college_tag: collegeTag || null,
      category,
      content,
      reply_to: replyTo || null,
      thread_depth: threadDepth,
      hashtags: extractHashtags(content),
      community_id: communityId || null
    }])
    .select()
    .single();

  if (error) {
    console.error('Error saving post:', error);
    return null;
  }
  return mapPost(data);
};

export const voteKattaPost = async (id: string, type: 'w' | 'l'): Promise<void> => {
  // We need to fetch current count to increment (in a real app, use an RPC for atomic increment)
  const { data: post } = await supabase.from('katta_posts').select('w_count, l_count').eq('id', id).single();
  if (!post) return;

  const updates = type === 'w' 
    ? { w_count: post.w_count + 1 }
    : { l_count: post.l_count + 1 };

  await supabase.from('katta_posts').update(updates).eq('id', id);
};

export const reportKattaPost = async (id: string): Promise<void> => {
  const { data: post } = await supabase.from('katta_posts').select('report_count').eq('id', id).single();
  if (!post) return;

  const newCount = post.report_count + 1;
  await supabase.from('katta_posts').update({ 
    report_count: newCount,
    is_hidden: newCount >= 3
  }).eq('id', id);
};

export const getTrendingPosts = (posts: KattaPost[]): KattaPost[] => {
  return [...posts]
    .filter(p => !p.isHidden && !p.replyTo)
    .map(p => {
      const hours = (Date.now() - new Date(p.createdAt).getTime()) / (1000 * 60 * 60);
      const score = (p.wCount - p.lCount) / Math.pow((hours + 2), 1.5);
      return { ...p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
};

export const getTrendingHashtags = (posts: KattaPost[]): string[] => {
  const counts: Record<string, number> = {};
  posts.forEach(p => {
    if (p.isHidden) return;
    p.hashtags?.forEach(tag => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(e => e[0])
    .slice(0, 5);
};

// Disable local seeding for production
export const seedInitialKattaPosts = async () => {};
