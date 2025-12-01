export interface Business {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  phone: string;
  address: string;
  rating: number;
  description: string;
  email: string;
  website: string;
  hours: string;
  images: string[];
}

export const businesses: Business[] = [
  { 
    id: '1', 
    name: 'Quick Fix Plumbing', 
    category: 'Home Services', 
    subcategory: 'Plumber', 
    phone: '+91 98765 43210', 
    address: '123 Main St, City', 
    rating: 4.5,
    description: 'Expert plumbing services for residential and commercial properties. 24/7 emergency service available.',
    email: 'contact@quickfix.com',
    website: 'www.quickfix.com',
    hours: 'Mon-Sat: 9:00 AM - 8:00 PM',
    images: ['https://images.unsplash.com/photo-1581578731117-104f2a8d23e9?w=500', 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500']
  },
  { 
    id: '2', 
    name: 'Auto Care Mechanics', 
    category: 'Automotive', 
    subcategory: 'Mechanic', 
    phone: '+91 98765 43211', 
    address: '456 Oak Ave, City', 
    rating: 4.8,
    description: 'Complete auto repair and maintenance services. Certified mechanics and genuine parts.',
    email: 'info@autocare.com',
    website: 'www.autocare.com',
    hours: 'Mon-Sat: 8:00 AM - 7:00 PM',
    images: ['https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500', 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500']
  },
  { 
    id: '3', 
    name: 'Legal Solutions', 
    category: 'Professional Services', 
    subcategory: 'Advocate', 
    phone: '+91 98765 43212', 
    address: '789 Pine Rd, City', 
    rating: 4.7,
    description: 'Experienced legal professionals providing consultation and representation for various legal matters.',
    email: 'help@legalsolutions.com',
    website: 'www.legalsolutions.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    images: ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500', 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=500']
  },
  { 
    id: '4', 
    name: 'Bright Spark Electric', 
    category: 'Home Services', 
    subcategory: 'Electrician', 
    phone: '+91 98765 43213', 
    address: '321 Elm St, City', 
    rating: 4.6,
    description: 'Professional electrical services for home and office. Safety inspections and installations.',
    email: 'service@brightspark.com',
    website: 'www.brightspark.com',
    hours: 'Mon-Sat: 9:00 AM - 9:00 PM',
    images: ['https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500', 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500']
  },
];
