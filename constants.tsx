
import { Trip, User, UserRole, Review } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    email: 'traveler@algeria.com',
    name: 'Ahmed Benali',
    role: UserRole.TRAVELER,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Algiers',
    phone: '+213 555 12 34 56'
  },
  {
    id: 'u2',
    email: 'guide@algeria.com',
    name: 'Karim Sahraoui',
    role: UserRole.GUIDE,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    bio: 'Professional Sahara guide with 15 years experience exploring the desert.',
    rating: 4.9,
    location: 'Djanet',
    phone: '+213 661 98 76 54'
  }
];

export const MOCK_TRIPS: Trip[] = [
  {
    id: 't1',
    title: 'Sahara Desert Adventure',
    description: 'A magical 3-day journey into the dunes of Tamanrasset.',
    price: 25000,
    duration: '3 Days',
    location: 'Tamanrasset, Algeria',
    category: 'Adventure',
    images: ['https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800'],
    rating: 4.8,
    reviewsCount: 124,
    guideId: 'u2',
    highlights: ['Desert camping', 'Camel trekking']
  },
  {
    id: 't2',
    title: 'Kasbah of Algiers',
    description: 'Explore the historic heart of Algiers.',
    price: 8500,
    duration: '1 Day',
    location: 'Algiers, Algeria',
    category: 'History',
    images: ['https://images.unsplash.com/photo-1590272456521-1bbe160a18ce?auto=format&fit=crop&q=80&w=800'],
    rating: 4.6,
    reviewsCount: 89,
    guideId: 'u2',
    highlights: ['Old architecture', 'Local markets']
  },
  {
    id: 't3',
    title: 'Hoggar Mountains Trek',
    description: 'Moderate trek through the volcanic peaks of Hoggar.',
    price: 18500,
    duration: '2 Days',
    location: 'Hoggar, Algeria',
    category: 'Moderate',
    images: ['https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&q=80&w=800'],
    rating: 4.7,
    reviewsCount: 124,
    guideId: 'u2',
    highlights: ['Sunset views', 'Mountain trails']
  },
  {
    id: 't4',
    title: 'Mediterranean Coast',
    description: 'Relax on the turquoise shores of the Mediterranean.',
    price: 12000,
    duration: '1 Day',
    location: 'Bejaia, Algeria',
    category: 'Beach',
    images: ['https://images.unsplash.com/photo-1533038595187-5d66ad224771?auto=format&fit=crop&q=80&w=800'],
    rating: 4.5,
    reviewsCount: 89,
    guideId: 'u2',
    highlights: ['Beach activities', 'Fresh seafood']
  }
];

// Added missing MOCK_REVIEWS export to resolve error in GuideProfile.tsx
export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Ahmed Benali',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'An incredible experience! Karim is the best guide for the Sahara exploration.',
    date: 'Dec 15, 2023'
  },
  {
    id: 'r2',
    userId: 'u3',
    userName: 'Sarah Jenkins',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 4,
    comment: 'Very professional and safety-conscious. The dunes were breathtaking at sunset.',
    date: 'Nov 22, 2023'
  },
  {
    id: 'r3',
    userId: 'u4',
    userName: 'Markus Weber',
    userAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'Authentic Algerian hospitality. Karim knows all the hidden spots of the Kasbah.',
    date: 'Oct 10, 2023'
  }
];

export const CATEGORIES = ['All', 'Adventure', 'History', 'Culture', 'Beach'];
