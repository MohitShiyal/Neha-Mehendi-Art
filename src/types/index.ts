// Type definitions for the Mehendi Artist Portfolio & Booking Website

export type GalleryCategory = 'all' | 'featured' | 'bridal' | 'occasion';

export interface GalleryItem {
  id: string;
  title: string;
  imageSrc: string;
  altText: string;
  tags?: string[];
  category?: string;
  isFeatured?: boolean;
}

export interface ServicePackage {
  id: string;
  title: string;
  subtitle: string;
  startingPrice?: string;
  duration?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  category: 'bridal' | 'family' | 'festive' | 'hourly';
  whatsAppInquiryTemplate: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  occasion: string; // e.g., "Bridal Mehendi - Sangeet Night"
  location?: string;
  quote: string;
  rating: number; // 1 to 5
  avatarImage?: string;
  date?: string;
}

export interface ArtistProfile {
  name: string;
  brandName: string;
  tagline: string;
  bio: string;
  yearsOfExperience: number;
  bridesAdorned: number;
  location: {
    city: string;
    state: string;
    keyZones?: string[];
    travelRadiusNote: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsAppNumber: string; // international format without symbols, e.g. "919876543210"
    instagramHandle: string;
    instagramUrl: string;
    email?: string;
  };
  hennaPromise: {
    title: string;
    description: string;
    ingredients: string[];
  };
}
