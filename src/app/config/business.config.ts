/**
 * V4U INTERIORS — Centralized business configuration
 * ---------------------------------------------------
 * Every piece of client-specific content lives here.
 * To reuse this website for a different client, edit ONLY this file
 * (plus brand colors in src/styles.css if needed).
 */
import { IconName } from '../shared/icon';

export interface NavLink {
  label: string;
  fragment: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export type ProjectCategory = 'Residential' | 'Villa' | 'Apartment' | 'Commercial';

export interface Project {
  name: string;
  location: string;
  category: ProjectCategory;
  image: string;
  alt: string;
  tall?: boolean;
}

export interface Benefit {
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: IconName;
}

export const BUSINESS = {
  name: 'V4U Interiors',
  tagline: 'Transforming Spaces Into Beautiful Experiences',
  subTagline:
    'Premium Interior Design Solutions for Homes, Villas & Commercial Spaces in Tirunelveli',
  trustLine: 'Residential • Commercial • Turnkey Interiors',

  city: 'Tirunelveli',
  state: 'Tamil Nadu',
  address: 'Tirunelveli, Tamil Nadu, India',

  phoneDisplay: '+91 74185 24333',
  phoneHref: 'tel:+917418524333',
  whatsappNumber: '917418524333',
  whatsappMessage:
    "Hello V4U Interiors! I'm interested in discussing an interior design project.",
  email: 'hello@v4uinteriors.in',

  heroImage:
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
  heroImageAlt: 'Elegant modern living room designed with warm neutral tones and premium furnishings',

  aboutImage:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
  aboutImageAlt: 'Contemporary villa exterior showcasing refined architectural design',

  aboutHeading: 'Designing Spaces That Feel Like Home',
  aboutText:
    'V4U Interiors is a Tirunelveli-based interior design studio focused on creating elegant, functional and personalised spaces. From concept to completion, we bring together thoughtful design, quality materials and attention to detail.',

  ctaHeading: 'Planning Your Dream Interior?',
  ctaSubtext:
    "Let's discuss your space and create a design that reflects your lifestyle.",

  copyright: '© 2026 V4U Interiors. All Rights Reserved.',

  navLinks: [
    { label: 'Home', fragment: 'home' },
    { label: 'About', fragment: 'about' },
    { label: 'Services', fragment: 'services' },
    { label: 'Projects', fragment: 'projects' },
    { label: 'Contact', fragment: 'contact' },
  ] as NavLink[],

  stats: [
    { value: '10+', label: 'Years Experience' },
    { value: '150+', label: 'Projects Completed' },
    { value: '98%', label: 'Customer Satisfaction' },
  ] as Stat[],

  services: [
    {
      title: 'Home Interiors',
      description:
        'Complete home interiors crafted around your lifestyle, taste and budget.',
      image:
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=900&auto=format&fit=crop',
      alt: 'Warm modern home interior with designer furniture and soft lighting',
    },
    {
      title: 'Modular Kitchen',
      description:
        'Smart, durable modular kitchens designed for effortless everyday cooking.',
      image:
        'https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=900&auto=format&fit=crop',
      alt: 'Modern modular kitchen with wooden cabinets and clean countertops',
    },
    {
      title: 'Living Room Design',
      description:
        'Inviting living spaces that balance comfort, style and functionality.',
      image:
        'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=900&auto=format&fit=crop',
      alt: 'Stylish living room with elegant sofa, textures and natural light',
    },
    {
      title: 'Bedroom Interiors',
      description:
        'Calm, personalised bedrooms designed for rest, storage and style.',
      image:
        'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=900&auto=format&fit=crop',
      alt: 'Serene bedroom interior with neutral palette and wooden accents',
    },
    {
      title: 'Office Interiors',
      description:
        'Productive, professional workspaces that reflect your brand identity.',
      image:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=900&auto=format&fit=crop',
      alt: 'Contemporary office lounge interior with modern furniture',
    },
    {
      title: 'Turnkey Interior Solutions',
      description:
        'End-to-end execution — design, materials and finishing under one roof.',
      image:
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop',
      alt: 'Premium finished bathroom interior with elegant fittings',
    },
  ] as Service[],

  projectCategories: ['All', 'Residential', 'Villa', 'Apartment', 'Commercial'],

  projects: [
    {
      name: 'Modern 3BHK Residence',
      location: 'Tirunelveli',
      category: 'Residential',
      image:
        'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1200&auto=format&fit=crop',
      alt: 'Modern 3BHK home interior with layered lighting and warm tones',
      tall: true,
    },
    {
      name: 'Luxury Villa Interiors',
      location: 'Palayamkottai',
      category: 'Villa',
      image:
        'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1200&auto=format&fit=crop',
      alt: 'Luxury villa living space with double height ceiling and premium decor',
    },
    {
      name: 'Compact Apartment Makeover',
      location: 'Tenkasi',
      category: 'Apartment',
      image:
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
      alt: 'Compact apartment living room optimised with smart furniture layout',
    },
    {
      name: 'Corporate Office Lounge',
      location: 'Tirunelveli Town',
      category: 'Commercial',
      image:
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop',
      alt: 'Corporate office lounge with contemporary seating and branding wall',
    },
    {
      name: 'Scandinavian Style Bedroom',
      location: 'Melapalayam',
      category: 'Residential',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
      alt: 'Bright bedroom in Scandinavian style with soft textiles',
    },
    {
      name: 'Boutique Cafe Interiors',
      location: 'Court Road, Tirunelveli',
      category: 'Commercial',
      image:
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
      alt: 'Boutique cafe interior with warm ambience and custom seating',
    },
    {
      name: 'Duplex Villa Project',
      location: 'Maharaja Nagar',
      category: 'Villa',
      image:
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop',
      alt: 'Modern duplex villa interior with staircase and open plan design',
      tall: true,
    },
    {
      name: 'Studio Apartment Design',
      location: 'Vannarapettai',
      category: 'Apartment',
      image:
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop',
      alt: 'Minimal studio apartment interior with efficient use of space',
    },
  ] as Project[],

  benefits: [
    {
      title: 'Personalised Designs',
      description:
        'Every space is designed around how you live — never copied from a catalogue.',
      icon: 'pencil',
    },
    {
      title: 'Quality Materials',
      description:
        'We source trusted brands and certified materials built to last for years.',
      icon: 'layers',
    },
    {
      title: 'Transparent Pricing',
      description:
        'Clear, itemised quotations upfront. No hidden costs, no surprises later.',
      icon: 'tag',
    },
    {
      title: 'End-to-End Support',
      description:
        'One dedicated team from first sketch to final handover — and beyond.',
      icon: 'shield',
    },
  ] as Benefit[],

  processSteps: [
    {
      number: '01',
      title: 'Consultation',
      description:
        'We visit your space, understand your needs, lifestyle and budget.',
    },
    {
      number: '02',
      title: 'Design & Planning',
      description:
        'Concepts, 3D visuals and material selections shared for your approval.',
    },
    {
      number: '03',
      title: 'Execution',
      description:
        'Skilled teams execute on-site with strict quality and timeline tracking.',
    },
    {
      number: '04',
      title: 'Handover',
      description:
        'Final walkthrough, snag-free finishing and after-completion support.',
    },
  ] as ProcessStep[],

  testimonials: [
    {
      quote:
        'Beautiful design and excellent attention to detail. The entire process was smooth and professional.',
      name: 'Demo Customer',
      role: 'Residential Project',
      initials: 'DC',
    },
    {
      quote:
        'They understood exactly what we wanted for our kitchen. The finish quality exceeded our expectations.',
      name: 'Demo Customer',
      role: 'Modular Kitchen',
      initials: 'DC',
    },
    {
      quote:
        'From design to handover everything was transparent and on schedule. Highly recommended studio.',
      name: 'Demo Customer',
      role: 'Office Interiors',
      initials: 'DC',
    },
  ] as Testimonial[],

  socials: [
    {
      label: 'Instagram',
      url: 'https://instagram.com/',
      icon: 'instagram',
    },
    {
      label: 'Facebook',
      url: 'https://facebook.com/',
      icon: 'facebook',
    },
    {
      label: 'WhatsApp',
      url: 'https://wa.me/917418524333',
      icon: 'whatsapp',
    },
  ] as SocialLink[],
};

/** Builds a WhatsApp deep link with a pre-filled message. */
export function whatsappLink(message: string = BUSINESS.whatsappMessage): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
