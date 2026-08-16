import { PUNE_DATA } from './pune';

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

const STORAGE_KEY = 'trix_katta_posts';
const HANDLES_PREFIX = ['FCRoad', 'Kothrud', 'Deccan', 'Camp', 'Baner', 'Aundh', 'Viman', 'KP'];
const HANDLES_SUFFIX = ['Ferrari', 'Katta', 'Drama', 'Ghost', 'Ninja', 'Vibe', 'King', 'Queen'];

import { getCurrentUser, generatePseudonym } from './authService';

export const extractHashtags = (content: string): string[] => {
  const matches = content.match(/#[a-zA-Z0-9_]+/g);
  return matches ? matches.map(tag => tag.toLowerCase()) : [];
};

export const getKattaPosts = (): KattaPost[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  return JSON.parse(data);
};

export const saveKattaPost = (
  content: string,
  category: PostCategory,
  areaTag: string,
  collegeTag?: string,
  city: string = 'pune',
  replyTo?: string,
  threadDepth: number = 0,
  communityId?: string
): KattaPost => {
  const posts = getKattaPosts();
  const user = getCurrentUser();
  
  const newPost: KattaPost = {
    id: Math.random().toString(36).substring(2, 15),
    handle: user ? user.handle : generatePseudonym(),
    city,
    areaTag,
    collegeTag,
    category,
    content,
    wCount: 0,
    lCount: 0,
    replyTo,
    threadDepth,
    isHidden: false,
    createdAt: new Date().toISOString(),
    reportCount: 0,
    hashtags: extractHashtags(content),
    communityId
  };
  
  posts.unshift(newPost);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  return newPost;
};

export const voteKattaPost = (id: string, type: 'w' | 'l'): void => {
  const posts = getKattaPosts();
  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) {
    if (type === 'w') posts[index].wCount += 1;
    if (type === 'l') posts[index].lCount += 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
};

export const reportKattaPost = (id: string): void => {
  const posts = getKattaPosts();
  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) {
    posts[index].reportCount += 1;
    if (posts[index].reportCount >= 3) {
      posts[index].isHidden = true;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
};

// Calculate trend score: score = (w - l) / (hours_since_post + 2)^1.5
export const getTrendingPosts = (posts: KattaPost[]): KattaPost[] => {
  return [...posts]
    .filter(p => !p.isHidden && !p.replyTo) // only root posts
    .map(p => {
      const hours = (Date.now() - new Date(p.createdAt).getTime()) / (1000 * 60 * 60);
      const score = (p.wCount - p.lCount) / Math.pow((hours + 2), 1.5);
      return { ...p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5); // top 5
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

// Seed some initial data if empty
export const seedInitialKattaPosts = () => {
  if (getKattaPosts().length === 0) {
    saveKattaPost("did y'all feel that earthquake or was it just my neighbour's bass?", "tea", "Koregaon Park");
    saveKattaPost("pmpml bus broke down middle of university circle. standard. avoid.", "rant", "Shivajinagar", "Pune University (SPPU)");
    saveKattaPost("best misal in pune is kata kirr, change my mind", "poll", "Deccan Gymkhana");
  }
};
