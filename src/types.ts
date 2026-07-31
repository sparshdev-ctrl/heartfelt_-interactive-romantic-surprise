export interface MemoryItem {
  id: string;
  date: string;
  title: string;
  description: string;
  location: string;
  imageUrl: string;
  tag: 'Firsts' | 'Adventures' | 'Cozy' | 'Celebrations';
}

export interface PolaroidItem {
  id: string;
  imageUrl: string;
  caption: string;
  date: string;
  rotation: number; // e.g. -3 to 3 degrees
}

export interface LoveReason {
  id: number;
  title: string;
  reason: string;
  iconName?: string;
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  duration: string;
  genre: string;
  note: string;
  synthMelody: string;
  audioSrc?: string; 
}

export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  icon: string;
  highlight: string;
}

export interface FutureDream {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  targetYear: string;
  icon: string;
}

export interface LoveCoupon {
  id: string;
  title: string;
  description: string;
  code: string;
  icon: string;
}
