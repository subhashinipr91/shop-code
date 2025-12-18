export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: 'food-pantry' | 'skincare' | 'wellness' | 'home';
  images: string[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: '61b15f88-a48b-4be5-a0c1-7e1b520fe117',
    name: 'Nilavembu Kudineer',
    description: 'Traditional Siddha herbal powder known for its immune-boosting and fever-reducing properties. Made from a blend of nine potent herbs including Nilavembu (Andrographis paniculata). Supports overall wellness and helps maintain healthy body temperature.',
    price: 149.00,
    stock: 100,
    category: 'wellness',
    images: ['/prd1.jpg'],
    featured: true,
  },
  {
    id: 'c8e441ba-9459-40c2-8782-fb95b4dee58c',
    name: 'Maha Boopathy Parpam',
    description: 'Classical Siddha parpam formulation prepared through traditional calcination methods. This mineral-based preparation supports respiratory health and overall vitality. Carefully processed following ancient Siddha practices.',
    price: 299.00,
    stock: 50,
    category: 'wellness',
    images: ['/prd-2.jpg'],
    featured: false,
  },
  {
    id: '7c60bda3-9461-45d8-af14-062f695182ee',
    name: 'Moolanivaranam Lehyam',
    description: 'Authentic Siddha herbal lehyam formulated for digestive wellness and piles management. This traditional jam-like preparation combines herbs known for their soothing and healing properties. Take as directed for best results.',
    price: 249.00,
    stock: 75,
    category: 'wellness',
    images: ['/prd-3.jpg'],
    featured: true,
  },
  {
    id: 'f3507db6-7dec-4d20-b884-f2c2cb2a06e5',
    name: 'Myzaime Enzyme Syrup',
    description: 'Natural herbal enzyme syrup designed to support healthy digestion and nutrient absorption. Formulated with traditional Siddha herbs that promote digestive enzyme activity. Ideal for daily digestive support.',
    price: 179.00,
    stock: 120,
    category: 'food-pantry',
    images: ['/pr-4.png'],
    featured: false,
  },
  {
    id: 'f847e37f-3b50-41df-b00e-2e8be676abcf',
    name: 'Feroneq Iron Tonic',
    description: 'Herbal iron tonic formulated to support healthy hemoglobin levels naturally. Made with iron-rich herbs and natural ingredients following Siddha principles. Supports energy levels and overall vitality.',
    price: 199.00,
    stock: 90,
    category: 'wellness',
    images: ['/fr.jpg'],
    featured: true,
  },
  {
    id: '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4',
    name: 'Pavala Parpam Tablets',
    description: 'Traditional Siddha parpam tablets known for their respiratory benefits. These classical tablets from Crescent Siddha Pharma support lung health and clear breathing naturally. Carefully processed following ancient Siddha practices.',
    price: 129.00,
    stock: 150,
    category: 'wellness',
    images: ['/pr-5.jpg'],
    featured: false,
  },
  {
    id: 'e46b4b73-e09d-4278-9f5d-581ff5166140',
    name: 'Narayana Thaliam',
    description: 'Traditional Siddha formulation known for its rejuvenating properties. This classical preparation supports vitality and overall wellness. Carefully processed following ancient Siddha practices.',
    price: 149.00,
    stock: 100,
    category: 'wellness',
    images: ['/nt.jpg'],
    featured: false,
  },
  {
    id: '8438bb50-dfff-4636-9d5f-332f1dcc40ad',
    name: 'Aadathoda Manappagu',
    description: 'Traditional Siddha formulation featuring Aadathoda (Justicia adhatoda), known for its respiratory benefits. This classical preparation from Crescent Siddha Pharma supports lung health and clear breathing naturally.',
    price: 189.00,
    stock: 60,
    category: 'wellness',
    images: ['/am.jpg'],
    featured: true,
  },
  {
    id: '8c682c78-f746-49a4-93da-9fbe93e8806e',
    name: 'Ashwagandhi Legiyam',
    description: 'Premium Siddha lehyam featuring Ashwagandha as the key ingredient. This traditional jam-like preparation from Crescent Siddha Pharma supports stress management, vitality, and overall wellness. A rejuvenating Siddha classic.',
    price: 349.00,
    stock: 70,
    category: 'wellness',
    images: ['/al.jpg'],
    featured: true,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (!category) return products;
  return products.filter(p => p.category === category);
};

export const getRelatedProducts = (productId: string, category: string, limit: number = 4): Product[] => {
  return products
    .filter(p => p.category === category && p.id !== productId)
    .slice(0, limit);
};
