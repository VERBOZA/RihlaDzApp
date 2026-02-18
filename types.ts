
export enum UserRole {
  TRAVELER = 'traveler',
  GUIDE = 'guide',
  ADMIN = 'admin'
}

export enum AppScreen {
  SPLASH = 'splash',
  LOGIN = 'login',
  REGISTER = 'register',
  HOME = 'home',
  BROWSE = 'browse',
  TRIP_DETAIL = 'trip_detail',
  GUIDE_PROFILE = 'guide_profile',
  BOOKING_FLOW = 'booking_flow',
  MY_BOOKINGS = 'my_bookings',
  GUIDE_DASHBOARD = 'guide_dashboard',
  PROFILE_SETTINGS = 'profile_settings',
  CHAT = 'chat',
  EDIT_PROFILE = 'edit_profile',
  NOTIFICATIONS = 'notifications',
  PAYMENTS = 'payments'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
  bio?: string;
  rating?: number;
  location?: string;
  phone?: string;
}

export interface Trip {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  category: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  guideId: string;
  highlights: string[];
}

export interface Booking {
  id: string;
  tripId: string;
  travelerId: string;
  guideId: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
  guests: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}
