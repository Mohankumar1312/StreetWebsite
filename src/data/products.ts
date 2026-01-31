export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  colors: string[];
  sizes: string[];
  badge?: 'New' | 'Trending' | 'Limited';
  description: string;
}

export const trendingProducts: Product[] = [
  {
    id: '1',
    name: 'Midnight Rebel',
    price: 899,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=1000&fit=crop',
    category: 'Graphic Tees',
    colors: ['Black', 'Navy', 'Charcoal'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Trending',
    description: 'Bold graphic print for the fearless'
  },
  {
    id: '2',
    name: 'Urban Legend',
    price: 799,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=1000&fit=crop',
    category: 'Street Style',
    colors: ['White', 'Black', 'Sand'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'New',
    description: 'Minimalist street vibes'
  },
  {
    id: '3',
    name: 'Neon Dreams',
    price: 999,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=1000&fit=crop',
    category: 'Limited Edition',
    colors: ['Black', 'Electric Blue'],
    sizes: ['M', 'L', 'XL'],
    badge: 'Limited',
    description: 'Glow in the dark print - only 100 pieces'
  },
  {
    id: '4',
    name: 'Street Code',
    price: 849,
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&h=1000&fit=crop',
    category: 'Tech Wear',
    colors: ['Black', 'Gray', 'Olive'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Trending',
    description: 'Matrix-inspired tech aesthetic'
  }
];

export const collections = [
  {
    id: 'c1',
    name: 'Retro Wave',
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&h=600&fit=crop',
    count: 12,
    tagline: '80s vibes, modern fit'
  },
  {
    id: 'c2',
    name: 'Dark Mode',
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=600&fit=crop',
    count: 18,
    tagline: 'All black everything'
  },
  {
    id: 'c3',
    name: 'Skate Culture',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=600&fit=crop',
    count: 15,
    tagline: 'Born on the streets'
  }
];
