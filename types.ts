
export interface HeritagePlace {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  tags: string[];
}

export interface User {
  name: string;
  email: string;
  isAuthenticated: boolean;
}

export interface GroundingSource {
  title?: string;
  uri: string;
}

export type View = 'home' | 'explore' | 'translate' | 'profile';
