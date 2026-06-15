export type AppScreen =
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'register'
  | 'home'
  | 'details'
  | 'search'
  | 'favorites'
  | 'notifications'
  | 'profile'
  | 'settings'
  | 'payment'
  | 'success';

export interface Property {
  id: string;
  title: string;
  type: 'Home' | 'Villa' | 'Appartment';
  price: number;
  pricePeriod?: string; // e.g. "/ month" or "Total Price"
  rating: number;
  address: string;
  images: string[];
  owner: {
    name: string;
    avatar: string;
    role: string;
    phone: string;
  };
  description: string;
  beds: number;
  baths: number;
  sqft: number;
  isPopular?: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'deal' | 'sold' | 'rating' | 'dream'; // matches the custom icons
  timestamp: string;
}

export interface UserSession {
  fullName: string;
  email: string;
  phone: string;
  phoneCode: string;
  favorites: string[]; // list of property IDs
  rentedListingId?: string;
  isAuthenticated: boolean;
}

export interface PaymentDetails {
  nameOnCard: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  country: string;
}
