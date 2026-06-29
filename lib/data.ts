export type Product = {
  id: number;
  title: string;
  niche: string;
  price: string;
  shop: string;
  reviews: number;
  listed: string;
  score: number;
  tags: string[];
};

export const products: Product[] = [
  { id: 1, title: 'Growing Minds & Wildflowers Teacher Shirt', niche: 'Teacher POD', price: '$29.00', shop: 'ClassroomBloomCo', reviews: 18, listed: 'Today', score: 94, tags: ['teacher shirt', 'wildflower', 'school gift'] },
  { id: 2, title: 'Retro Fourth Grade Teacher Comfort Colors Tee', niche: 'Grade Level', price: '$31.99', shop: 'TeachVibesStudio', reviews: 42, listed: '1 day ago', score: 89, tags: ['fourth grade', 'comfort colors', 'teacher tee'] },
  { id: 3, title: 'Bookish Teacher Floral Reading Shirt', niche: 'Book Teacher', price: '$27.50', shop: 'HappyDeskDesigns', reviews: 9, listed: '2 days ago', score: 87, tags: ['bookish', 'reading teacher', 'floral'] },
  { id: 4, title: 'Kindergarten Crew Pencil Bow Shirt', niche: 'Kindergarten', price: '$28.00', shop: 'PODSeedStudio', reviews: 5, listed: 'Today', score: 91, tags: ['kindergarten', 'pencil bow', 'back to school'] },
  { id: 5, title: 'Messy Bun Teacher Life Shirt', niche: 'Teacher Humor', price: '$24.99', shop: 'CuteClassroomCo', reviews: 77, listed: '3 days ago', score: 78, tags: ['teacher life', 'messy bun', 'gift'] }
];

export const stats = [
  { label: 'New Listings', value: '132', note: '+24 today' },
  { label: 'Avg Opportunity', value: '88', note: 'High' },
  { label: 'Low Review Ideas', value: '41', note: 'Good entry' },
  { label: 'Top Niche', value: 'Teacher', note: 'POD ready' }
];
