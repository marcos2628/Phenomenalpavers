import { Service, Project, SiteSettings } from './types.ts';

export const DEFAULT_SERVICES: Service[] = [
  {
    id: '1',
    title: 'Pool Remodeling',
    description: 'Transform your old pool into a backyard oasis with our premium resurfacing and tile work specialized for Florida homes.',
    icon: 'fa-swimming-pool',
    image: 'https://picsum.photos/seed/pool1/800/600'
  },
  {
    id: '2',
    title: 'Paver Installation',
    description: 'High-quality brick and stone paver installation for walkways, decks, and outdoor living spaces.',
    icon: 'fa-th-large',
    image: 'https://picsum.photos/seed/pavers1/800/600'
  },
  {
    id: '3',
    title: 'Driveways',
    description: 'Durable and beautiful driveway solutions that enhance your curb appeal and withstand Florida weather.',
    icon: 'fa-car',
    image: 'https://picsum.photos/seed/driveway1/800/600'
  },
  {
    id: '4',
    title: 'Patio Construction',
    description: 'Custom designed patios perfect for outdoor dining, entertaining, and relaxation.',
    icon: 'fa-umbrella-beach',
    image: 'https://picsum.photos/seed/patio1/800/600'
  }
];

export const DEFAULT_PROJECTS: Project[] = [
  { id: '1', title: 'Luxury Pool Deck', category: 'Pool Remodeling', location: 'Orlando, FL', image: 'https://picsum.photos/seed/proj1/600/400' },
  { id: '2', title: 'Modern Driveway', category: 'Driveways', location: 'Tampa, FL', image: 'https://picsum.photos/seed/proj2/600/400' },
  { id: '3', title: 'Sunset Patio', category: 'Patios', location: 'Miami, FL', image: 'https://picsum.photos/seed/proj3/600/400' },
  { id: '4', title: 'Commercial Paver Walk', category: 'Pavers Installation', location: 'Jacksonville, FL', image: 'https://picsum.photos/seed/proj4/600/400' },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  companyName: 'Phenomenal Pavers',
  phone: '(555) 123-4567',
  email: 'info@phenomenalpavers.com',
  address: '123 Sunshine Way, Orlando, FL 32801',
  instagram: 'https://www.instagram.com/phenomenal_pavers',
  heroTitle: 'Transforming Florida Backyards into Paradises',
  heroSubTitle: 'Professional Pool Remodeling, Paver Installation, and Driveway Services Across the Sunshine State.'
};