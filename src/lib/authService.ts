import { supabase } from './supabaseClient';

export interface User {
  id: string;
  handle: string; // The generated pseudonym
  city: string;
  following: string[]; // array of handles they follow
}

const AUTH_KEY = 'trix_current_user_id';
const HANDLES_PREFIX = ['FCRoad', 'Kothrud', 'Deccan', 'Camp', 'Baner', 'Aundh', 'Viman', 'KP'];
const HANDLES_SUFFIX = ['Ferrari', 'Katta', 'Drama', 'Ghost', 'Ninja', 'Vibe', 'King', 'Queen'];

export const generatePseudonym = () => {
  const p = HANDLES_PREFIX[Math.floor(Math.random() * HANDLES_PREFIX.length)];
  const s = HANDLES_SUFFIX[Math.floor(Math.random() * HANDLES_SUFFIX.length)];
  const n = Math.floor(Math.random() * 999);
  return `@${p}${s}${n}`;
};

// We will keep a local memory cache of the user to avoid constant DB calls, 
// but it should be synced when possible.
let cachedUser: User | null = null;

export const getCurrentUser = (): User | null => {
  return cachedUser;
};

// Refreshes the local cache from Supabase
export const refreshUser = async () => {
  const userId = localStorage.getItem(AUTH_KEY);
  if (!userId) return null;

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error || !data) {
    console.error("Failed to fetch user", error);
    return null;
  }

  cachedUser = data;
  return cachedUser;
};

export const loginMockUser = async (city: string = 'pune') => {
  // If user already exists locally, refresh and return them
  const existingId = localStorage.getItem(AUTH_KEY);
  if (existingId) {
    const user = await refreshUser();
    if (user) return user;
  }

  // Create new user in Supabase
  const handle = generatePseudonym();
  
  const { data, error } = await supabase
    .from('users')
    .insert([
      { handle, city, following: [] }
    ])
    .select()
    .single();

  if (error || !data) {
    console.error('Failed to create user', error);
    throw new Error('Failed to create user');
  }

  localStorage.setItem(AUTH_KEY, data.id);
  cachedUser = data;
  return data as User;
};

export const logoutMockUser = () => {
  localStorage.removeItem(AUTH_KEY);
  cachedUser = null;
};

export const toggleFollow = async (handleToFollow: string) => {
  if (!cachedUser) return;

  let newFollowing = [...(cachedUser.following || [])];
  
  if (newFollowing.includes(handleToFollow)) {
    newFollowing = newFollowing.filter(h => h !== handleToFollow);
  } else {
    newFollowing.push(handleToFollow);
  }

  // Optimistic update locally
  cachedUser.following = newFollowing;

  // Push to Supabase
  const { error } = await supabase
    .from('users')
    .update({ following: newFollowing })
    .eq('id', cachedUser.id);

  if (error) {
    console.error('Failed to update follow status', error);
    // You could revert optimistic update here if needed
  }
};

export const isFollowing = (handle: string): boolean => {
  if (!cachedUser || !cachedUser.following) return false;
  return cachedUser.following.includes(handle);
};
