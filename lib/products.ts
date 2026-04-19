export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'men' | 'women' | 'jackets' | 'vintage' | 'streetwear';
  size: string[];
  condition: 'mint' | 'excellent' | 'good' | 'fair';
  style: string;
  description: string;
  stock: number;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Vintage Levi\'s 501',
    price: 45,
    image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop',
    category: 'men',
    size: ['30', '32', '34', '36'],
    condition: 'excellent',
    style: 'Vintage',
    description: 'Classic 90s Levi\'s 501 in dark indigo. Perfect fit, minimal fading.',
    stock: 1,
  },
  {
    id: '2',
    name: 'Oversized Wool Blazer',
    price: 55,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=500&fit=crop',
    category: 'women',
    size: ['M', 'L'],
    condition: 'excellent',
    style: 'Casual',
    description: 'Charcoal wool blazer with perfect draping. Unisex fit.',
    stock: 1,
  },
  {
    id: '3',
    name: 'Carhartt Workwear Jacket',
    price: 65,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop',
    category: 'jackets',
    size: ['M', 'L', 'XL'],
    condition: 'good',
    style: 'Streetwear',
    description: 'Heavy-duty Carhartt jacket. Perfect for layering.',
    stock: 1,
  },
  {
    id: '4',
    name: 'Vintage Nike Tech Fleece',
    price: 50,
    image: 'https://images.unsplash.com/photo-1556821552-7f41c5d440db?w=500&h=500&fit=crop',
    category: 'men',
    size: ['S', 'M', 'L'],
    condition: 'mint',
    style: 'Streetwear',
    description: 'Crisp Nike Tech Fleece in olive. Rare colorway.',
    stock: 1,
  },
  {
    id: '5',
    name: 'Slip Dress Y2K',
    price: 35,
    image: 'https://images.unsplash.com/photo-1595777707802-221f0e1ebb36?w=500&h=500&fit=crop',
    category: 'women',
    size: ['XS', 'S', 'M'],
    condition: 'excellent',
    style: 'Vintage',
    description: 'Satin slip dress. Perfect for layering or standalone.',
    stock: 1,
  },
  {
    id: '6',
    name: 'Corduroy Shirt',
    price: 40,
    image: 'https://images.unsplash.com/photo-1597070689191-18dc2d27cfe2?w=500&h=500&fit=crop',
    category: 'men',
    size: ['S', 'M', 'L', 'XL'],
    condition: 'good',
    style: 'Casual',
    description: 'Burnt orange corduroy. Timeless piece.',
    stock: 1,
  },
  {
    id: '7',
    name: 'Baggy Fit Jeans',
    price: 42,
    image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop',
    category: 'men',
    size: ['28', '30', '32', '34'],
    condition: 'excellent',
    style: 'Streetwear',
    description: 'Y2K baggy fit. Stone washed, authentic.',
    stock: 1,
  },
  {
    id: '8',
    name: 'Leather Jacket',
    price: 120,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop',
    category: 'jackets',
    size: ['S', 'M', 'L'],
    condition: 'excellent',
    style: 'Vintage',
    description: 'Classic black leather. Soft, well-maintained.',
    stock: 1,
  },
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category);
}
