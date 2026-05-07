import { Service, Testimonial, ServiceArea } from './types';
import { Truck, Sofa, Refrigerator, Home, Hammer, Building2 } from 'lucide-react';

export const COMPANY_NAME = "Junk Helper";
export const COMPANY_PHONE = "+1 703-420-7987";
export const COMPANY_EMAIL = "info@junkhelper.net";
export const COMPANY_CITY = "Southwest VA & Northwest NC";

export const SERVICES: Service[] = [
  {
    id: 'residential',
    title: 'Residential Junk Removal',
    description: 'Complete home cleanouts, furniture removal, and household junk disposal.',
    iconName: 'Home'
  },
  {
    id: 'commercial',
    title: 'Commercial Junk Removal',
    description: 'Office cleanouts, retail space clearing, and business waste removal.',
    iconName: 'Building2'
  },
  {
    id: 'construction',
    title: 'Construction Debris',
    description: 'Fast removal of drywall, flooring, lumber, and renovation materials.',
    iconName: 'Hammer'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Tina',
    location: 'Galax, VA',
    rating: 5,
    text: 'Quick quote, no hidden fees, and super polite team.',
    date: '2023-10-15'
  },
  {
    id: '2',
    name: 'Mike Ross',
    location: 'Wytheville, VA',
    rating: 5,
    text: 'Best pricing I found. The crew was professional and swept up afterwards. Highly recommend!',
    date: '2023-11-02'
  },
  {
    id: '3',
    name: 'Jason P.',
    location: 'Christiansburg, VA',
    rating: 5,
    text: 'Showed up right on time for our office cleanout. Very professional and efficient.',
    date: '2024-01-12'
  },
  {
    id: '4',
    name: 'Sarah M.',
    location: 'Mount Airy, NC',
    rating: 5,
    text: 'Excellent service! They made clearing out my parents attic so much easier than I expected.',
    date: '2024-02-05'
  }
];

export const SERVICE_AREAS: ServiceArea[] = [
  { city: 'Galax', zipCodes: ['24333'] },
  { city: 'Fries', zipCodes: ['24330'] },
  { city: 'Sparta', zipCodes: ['28675'] },
  { city: 'Independence', zipCodes: ['24348'] },
  { city: 'Wytheville', zipCodes: ['24382'] },
  { city: 'Christiansburg', zipCodes: ['24073'] },
  { city: 'Radford', zipCodes: ['24141'] },
  { city: 'Hillsville', zipCodes: ['24343'] },
  { city: 'Mount Airy', zipCodes: ['27030'] },
];

export const PRICE_LIST = [
  { category: 'SPECIALTY CLEANOUTS', items: [
    { name: 'Apartment Cleanouts', price: 'Quote Required' },
    { name: 'Estate Cleanouts', price: 'Quote Required' },
    { name: 'Storage Unit Cleanouts', price: 'Quote Required' },
    { name: 'Eviction Cleanouts', price: 'Quote Required' },
    { name: 'Foreclosure Cleanout', price: 'Quote Required' },
    { name: 'Garage Cleanouts', price: 'Quote Required' },
    { name: 'Hoarder Cleanout', price: 'Quote Required' }
  ]},
  { category: 'LOAD PRICING', items: [
    { name: 'Minimum Load', price: '$100' },
    { name: '1/4 Load', price: '$210' },
    { name: '1/2 Load', price: '$350' },
    { name: '3/4 Load', price: '$615' },
    { name: 'Full Load', price: '$715+' }
  ]},
  { category: 'FURNITURE & MATTRESSES', items: [
    { name: 'Chair / Recliner', price: '$25 – $50' },
    { name: 'Sofa (Standard)', price: '$75 – $125' },
    { name: 'Sectional Sofa', price: '$125 – $200' },
    { name: 'Sofa Bed / Futon', price: '$75 – $150' },
    { name: 'Full Bed Set', price: '$125 – $175' },
    { name: 'Mattress or Box Spring', price: '$50 – $75' },
    { name: 'Dresser / Armoire', price: '$50 – $95' },
    { name: 'Dining Table', price: '$50 – $85' },
    { name: 'Office Desk (Large)', price: '$65 – $95' }
  ]},
  { category: 'APPLIANCES & ELECTRONICS', items: [
    { name: 'Refrigerator / Freezer', price: '$95 – $135' },
    { name: 'Washer / Dryer / Stove', price: '$75 – $95' },
    { name: 'Dishwasher', price: '$65 – $90' },
    { name: 'A/C Unit', price: '$45 – $75' },
    { name: 'Microwave', price: '$30 – $50' },
    { name: 'TV (Flat Screen)', price: '$50' },
    { name: 'Monitor / Printer', price: '$25 – $45' }
  ]},
  { category: 'OUTDOOR & HEAVY ITEMS', items: [
    { name: 'Push Mower', price: '$60 – $95' },
    { name: 'Riding Mower', price: '$165 – $245' },
    { name: 'Treadmill / Elliptical', price: '$80 – $135' },
    { name: 'Hot Tub', price: '$250 – $450' },
    { name: 'Pool Table', price: '$200 – $425' },
    { name: 'Piano / Safe', price: '$150 – $325' }
  ]},
  { category: 'DEBRIS & MATERIAL REMOVAL', items: [
    { name: 'Construction / Shingles', price: '$125 – $400' },
    { name: 'Concrete / Dirt / Brick', price: '$150 – $550+' },
    { name: 'Wood / Brush / Yard Waste', price: '$125 – $400' }
  ]}
];
