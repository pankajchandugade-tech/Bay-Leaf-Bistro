export type MenuItemCategory = 'ALL' | 'COFFEE' | 'BREAKFAST' | 'MAINS' | 'DESSERTS';

export interface MenuItem {
  id: string;
  name: string;
  category: 'COFFEE' | 'BREAKFAST' | 'MAINS' | 'DESSERTS';
  description: string;
  price: number;
  isVeg: boolean;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  isGlutenFree?: boolean;
  isVegan?: boolean;
  image?: string;
  pairingNote?: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  review: string;
  highlight: string;
  avatar?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'coffee' | 'food' | 'desserts' | 'evening' | 'videos';
  image: string;
  aspect: 'portrait' | 'landscape' | 'tall' | 'wide' | 'square';
  caption: string;
  mediaType?: 'image' | 'video';
  videoUrl?: string;
  duration?: string;
}

export interface BistroVideo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  videoUrl: string;
  posterImage: string;
  category: string;
  duration: string;
  tag: string;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  specialRequest: string;
}
