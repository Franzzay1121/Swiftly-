import groceriesImg from '@/assets/product-groceries.jpg';
import electronicsImg from '@/assets/product-electronics.jpg';
import cosmeticsImg from '@/assets/product-cosmetics.jpg';
import householdImg from '@/assets/product-household.jpg';
import babyImg from '@/assets/product-baby.jpg';
import beveragesImg from '@/assets/product-beverages.jpg';
import lorisBubbleGumImg from '@/assets/bbnhjkzay.jpg';
import lorisSpringBreezeImg from '@/assets/wertzay.jpg';
import lorisPatchouliImg from '@/assets/wertvzay.jpg';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Fresh Grocery Bundle',
    description: 'A curated selection of fresh fruits, vegetables, and bread for your family.',
    price: 85.00,
    image: groceriesImg,
    category: 'Groceries',
  },
  {
    id: '2',
    name: 'Tech Accessories Pack',
    description: 'Essential phone accessories including cases, chargers, and earbuds.',
    price: 120.00,
    image: electronicsImg,
    category: 'Electronics',
  },
  {
    id: '3',
    name: 'Skincare Essentials',
    description: 'Premium skincare collection with moisturizers, serums, and cleansers.',
    price: 195.00,
    image: cosmeticsImg,
    category: 'Beauty',
  },
  {
    id: '4',
    name: 'Household Cleaning Kit',
    description: 'Complete cleaning supplies for a spotless home. Eco-friendly options.',
    price: 65.00,
    image: householdImg,
    category: 'Household',
  },
  {
    id: '5',
    name: 'Baby Care Bundle',
    description: 'Everything you need for baby care - diapers, wipes, and gentle skincare.',
    price: 110.00,
    image: babyImg,
    category: 'Baby',
  },
  {
    id: '6',
    name: 'Refreshing Beverages Pack',
    description: 'Assorted juices and refreshing drinks for the whole family.',
    price: 45.00,
    image: beveragesImg,
    category: 'Beverages',
  },
  {
    id: '7',
    name: 'LORIS PARFUM Bubble Gum Reed Diffuser',
    description: 'Sweet and playful bubble gum fragrance that brings a fun, nostalgic scent to your space. Long-lasting room fragrance with natural reeds.',
    price: 75.00,
    image: lorisBubbleGumImg,
    category: 'Home Fragrance',
  },
  {
    id: '8',
    name: 'LORIS PARFUM Spring Breeze Reed Diffuser',
    description: 'Fresh and invigorating spring breeze fragrance with natural reeds. Long-lasting room fragrance that fills your space with a delightful scent.',
    price: 75.00,
    image: lorisSpringBreezeImg,
    category: 'Home Fragrance',
  },
  {
    id: '9',
    name: 'LORIS PARFUM Patchouli & Bergamot Reed Diffuser',
    description: 'Exotic blend of patchouli and bergamot essential oils. A sophisticated fragrance that creates a warm, inviting atmosphere in your home.',
    price: 80.00,
    image: lorisPatchouliImg,
    category: 'Home Fragrance',
  },
];

export const categories = ['All', 'Groceries', 'Electronics', 'Beauty', 'Household', 'Baby', 'Beverages', 'Home Fragrance'];
