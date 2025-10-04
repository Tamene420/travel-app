export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  shortDescription: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  coordinates: [number, number];
  highlights: string[];
  bestTimeToVisit: string;
  currency: string;
  category: 'beach' | 'city' | 'mountain' | 'cultural' | 'adventure';
}

export interface Review {
  id: string;
  destinationId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  destinationId: string;
  startDate: string;
  endDate: string;
  travelers: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Greece',
    description: 'Experience the magic of Santorini with its iconic blue-domed churches, stunning sunsets, and crystalline waters. This volcanic island offers a perfect blend of romance, culture, and natural beauty that will leave you breathless.',
    shortDescription: 'Iconic Greek island with stunning sunsets and white-washed buildings',
    price: 1200,
    rating: 4.8,
    reviewCount: 234,
    images: [
      'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg',
      'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg',
      'https://images.pexels.com/photos/2901215/pexels-photo-2901215.jpeg'
    ],
    coordinates: [36.3932, 25.4615],
    highlights: ['Iconic sunsets', 'Blue-domed churches', 'Volcanic beaches', 'Wine tasting'],
    bestTimeToVisit: 'April - October',
    currency: 'EUR',
    category: 'beach'
  },
  {
    id: '2',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Discover the enchanting island of Bali, where ancient temples meet pristine beaches and lush rice terraces. Immerse yourself in Balinese culture, enjoy world-class spas, and experience the warmth of local hospitality.',
    shortDescription: 'Tropical paradise with temples, rice terraces, and pristine beaches',
    price: 800,
    rating: 4.7,
    reviewCount: 456,
    images: [
      'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg',
      'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg',
      'https://images.pexels.com/photos/2583852/pexels-photo-2583852.jpeg'
    ],
    coordinates: [-8.4095, 115.1889],
    highlights: ['Ancient temples', 'Rice terraces', 'Spa retreats', 'Local culture'],
    bestTimeToVisit: 'April - September',
    currency: 'IDR',
    category: 'cultural'
  },
  {
    id: '3',
    name: 'Tokyo',
    country: 'Japan',
    description: 'Step into the future in Tokyo, where cutting-edge technology meets traditional culture. From bustling Shibuya crossing to serene temples, experience the perfect harmony of old and new in this vibrant metropolis.',
    shortDescription: 'Modern metropolis blending tradition with cutting-edge technology',
    price: 1500,
    rating: 4.9,
    reviewCount: 389,
    images: [
      'https://images.pexels.com/photos/2850290/pexels-photo-2850290.jpeg',
      'https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg',
      'https://images.pexels.com/photos/1510595/pexels-photo-1510595.jpeg'
    ],
    coordinates: [35.6762, 139.6503],
    highlights: ['Modern architecture', 'Traditional temples', 'Street food', 'Technology'],
    bestTimeToVisit: 'March - May, September - November',
    currency: 'JPY',
    category: 'city'
  },
  {
    id: '4',
    name: 'Swiss Alps',
    country: 'Switzerland',
    description: 'Experience breathtaking mountain vistas in the Swiss Alps, where snow-capped peaks meet pristine lakes and charming villages. Perfect for skiing, hiking, and immersing yourself in Alpine culture.',
    shortDescription: 'Majestic mountain ranges with skiing, hiking, and Alpine villages',
    price: 2000,
    rating: 4.9,
    reviewCount: 198,
    images: [
      'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
      'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg',
      'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg'
    ],
    coordinates: [46.5197, 7.4815],
    highlights: ['Mountain peaks', 'Skiing', 'Alpine villages', 'Cable cars'],
    bestTimeToVisit: 'December - March, June - September',
    currency: 'CHF',
    category: 'mountain'
  },
  {
    id: '5',
    name: 'Maldives',
    country: 'Maldives',
    description: 'Escape to paradise in the Maldives, where crystal-clear turquoise waters meet pristine white sand beaches. Stay in luxurious overwater bungalows and experience the ultimate tropical getaway.',
    shortDescription: 'Tropical paradise with overwater bungalows and crystal-clear lagoons',
    price: 3000,
    rating: 4.8,
    reviewCount: 167,
    images: [
      'https://images.pexels.com/photos/1449773/pexels-photo-1449773.jpeg',
      'https://images.pexels.com/photos/3250613/pexels-photo-3250613.jpeg',
      'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg'
    ],
    coordinates: [3.2028, 73.2207],
    highlights: ['Overwater bungalows', 'Coral reefs', 'Water sports', 'Luxury resorts'],
    bestTimeToVisit: 'November - April',
    currency: 'MVR',
    category: 'beach'
  },
  {
    id: '6',
    name: 'Machu Picchu',
    country: 'Peru',
    description: 'Discover the lost city of the Incas at Machu Picchu, one of the New Seven Wonders of the World. Trek through breathtaking Andean landscapes and uncover ancient mysteries in this archaeological marvel.',
    shortDescription: 'Ancient Incan citadel high in the Andes mountains',
    price: 1100,
    rating: 4.9,
    reviewCount: 312,
    images: [
      'https://images.pexels.com/photos/259967/pexels-photo-259967.jpeg',
      'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg',
      'https://images.pexels.com/photos/2356046/pexels-photo-2356046.jpeg'
    ],
    coordinates: [-13.1631, -72.5450],
    highlights: ['Ancient ruins', 'Inca Trail', 'Mountain views', 'Archaeological sites'],
    bestTimeToVisit: 'May - September',
    currency: 'PEN',
    category: 'adventure'
  },
  {
    id: '7',
    name: 'Paris',
    country: 'France',
    description: 'Fall in love with the City of Light, where art, culture, and romance come together. From the iconic Eiffel Tower to world-class museums and charming cafés, Paris offers an unforgettable experience.',
    shortDescription: 'The City of Light with iconic landmarks and romantic atmosphere',
    price: 1300,
    rating: 4.7,
    reviewCount: 521,
    images: [
      'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg',
      'https://images.pexels.com/photos/1461974/pexels-photo-1461974.jpeg',
      'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg'
    ],
    coordinates: [48.8566, 2.3522],
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River', 'French cuisine'],
    bestTimeToVisit: 'April - June, September - October',
    currency: 'EUR',
    category: 'city'
  },
  {
    id: '8',
    name: 'Cape Town',
    country: 'South Africa',
    description: 'Experience the beauty of Cape Town, where dramatic mountains meet the ocean. Explore vibrant neighborhoods, world-class wine regions, and witness breathtaking sunsets from Table Mountain.',
    shortDescription: 'Stunning coastal city with Table Mountain and wine regions',
    price: 900,
    rating: 4.6,
    reviewCount: 287,
    images: [
      'https://images.pexels.com/photos/259447/pexels-photo-259447.jpeg',
      'https://images.pexels.com/photos/1518015/pexels-photo-1518015.jpeg',
      'https://images.pexels.com/photos/3935350/pexels-photo-3935350.jpeg'
    ],
    coordinates: [-33.9249, 18.4241],
    highlights: ['Table Mountain', 'Wine country', 'Penguins', 'Waterfront'],
    bestTimeToVisit: 'October - April',
    currency: 'ZAR',
    category: 'city'
  }
];