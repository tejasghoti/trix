import { supabase } from './supabaseClient';

export interface Community {
  id: string; // e.g. 'PuneTech'
  name: string;
  description: string;
  memberCount: number;
  bannerColor: string;
  creatorHandle: string;
}

const mapCommunity = (row: any): Community => ({
  id: row.id,
  name: row.name,
  description: row.description,
  memberCount: row.member_count,
  bannerColor: row.banner_color,
  creatorHandle: row.creator_handle
});

export const getCommunities = async (): Promise<Community[]> => {
  const { data, error } = await supabase
    .from('communities')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching communities:', error);
    return [];
  }
  return data.map(mapCommunity);
};

export const saveCommunity = async (name: string, description: string, creatorHandle: string): Promise<Community | null> => {
  const id = name.replace(/\s+/g, '').toLowerCase();
  const bannerColor = ['bg-red-500', 'bg-blue-500', 'bg-yellow-400', 'bg-purple-500', 'bg-orange-500'][Math.floor(Math.random() * 5)];
  
  const { data, error } = await supabase
    .from('communities')
    .insert([{
      id,
      name,
      description,
      member_count: 1,
      banner_color: bannerColor,
      creator_handle: creatorHandle
    }])
    .select()
    .single();

  if (error) {
    console.error('Error saving community:', error);
    return null;
  }
  
  return mapCommunity(data);
};

export const seedInitialCommunities = async () => {};
