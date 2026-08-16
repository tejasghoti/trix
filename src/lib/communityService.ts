import { KattaPost } from './kattaService';

export interface Community {
  id: string; // e.g. 'PuneTech'
  name: string;
  description: string;
  memberCount: number;
  bannerColor: string;
  creatorHandle: string;
}

const STORAGE_KEY = 'trix_communities';

export const getCommunities = (): Community[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  return JSON.parse(data);
};

export const saveCommunity = (name: string, description: string, creatorHandle: string): Community => {
  const comms = getCommunities();
  const newComm: Community = {
    id: name.replace(/\s+/g, '').toLowerCase(),
    name,
    description,
    memberCount: 1, // creator
    bannerColor: ['bg-red-500', 'bg-blue-500', 'bg-yellow-400', 'bg-purple-500', 'bg-orange-500'][Math.floor(Math.random() * 5)],
    creatorHandle
  };
  comms.push(newComm);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comms));
  return newComm;
};

export const seedInitialCommunities = () => {
  if (getCommunities().length === 0) {
    saveCommunity('PuneTech', 'All things dev in Pune', '@admin');
    saveCommunity('FCRoadFoodies', 'Street food reviews and recommendations', '@admin');
  }
};
