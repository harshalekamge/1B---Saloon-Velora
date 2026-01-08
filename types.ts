
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price: string;
  category: 'hair' | 'skin' | 'nails' | 'makeup' | 'wellness';
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  title: string;
  category: string;
}
