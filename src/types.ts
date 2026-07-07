export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in Rupees
  rating: number; // e.g., 4.8
  imagePlaceholder: string; // URL of the placeholder image
  category: 'hot-coffee' | 'cold-coffee' | 'not-coffee' | 'softies' | 'snacks' | 'maggie' | 'buns' | 'bites';
  badge?: string; // e.g., "Signature", "Best Seller", "New"
  isFavourite?: boolean;
  prices?: {
    Mini: number;
    Regular: number;
  };
}

export interface Review {
  id: string;
  name: string;
  imagePlaceholder: string;
  rating: number;
  text: string;
  role: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  imagePlaceholder: string;
}

export interface PromoBanner {
  id: string;
  title: string;
  description: string;
  tag: string;
  price: string;
  imagePlaceholder: string;
  ctaText: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: string;
  comments: string;
  caption: string;
}
