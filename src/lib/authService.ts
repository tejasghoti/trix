export interface User {
  id: string;
  handle: string; // The generated pseudonym
  city: string;
  following: string[]; // array of handles they follow
}

const AUTH_KEY = 'trix_current_user';
const HANDLES_PREFIX = ['FCRoad', 'Kothrud', 'Deccan', 'Camp', 'Baner', 'Aundh', 'Viman', 'KP'];
const HANDLES_SUFFIX = ['Ferrari', 'Katta', 'Drama', 'Ghost', 'Ninja', 'Vibe', 'King', 'Queen'];

export const generatePseudonym = () => {
  const p = HANDLES_PREFIX[Math.floor(Math.random() * HANDLES_PREFIX.length)];
  const s = HANDLES_SUFFIX[Math.floor(Math.random() * HANDLES_SUFFIX.length)];
  const n = Math.floor(Math.random() * 999);
  return `@${p}${s}${n}`;
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
};

export const loginMockUser = (city: string = 'pune') => {
  // If user already exists, just return them
  const existing = getCurrentUser();
  if (existing) return existing;

  const newUser: User = {
    id: Math.random().toString(36).substring(2, 15),
    handle: generatePseudonym(),
    city,
    following: [],
  };
  localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
  return newUser;
};

export const logoutMockUser = () => {
  localStorage.removeItem(AUTH_KEY);
};

export const toggleFollow = (handleToFollow: string) => {
  const user = getCurrentUser();
  if (!user) return;

  if (user.following.includes(handleToFollow)) {
    user.following = user.following.filter(h => h !== handleToFollow);
  } else {
    user.following.push(handleToFollow);
  }
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
};

export const isFollowing = (handle: string): boolean => {
  const user = getCurrentUser();
  if (!user) return false;
  return user.following.includes(handle);
};
