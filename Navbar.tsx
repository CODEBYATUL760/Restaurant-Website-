export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'STARTERS' | 'MAIN COURSE' | 'PIZZA' | 'PASTA' | 'DESSERTS' | 'BEVERAGES';
  image: string;
  isChefSpecial?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  preparationTime?: string;
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  specialty: string;
  image: string;
  signatureDish: string;
  experience: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
  role: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  code: string;
  badge: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
  spanClass: string; // for masonry grid layouts
}
