export interface Service {
  id: string;
  name: string;
  description: string;
  icon: any;
  price: number;
  duration: string;
  rating: number;
  reviews: number;
}

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Plumbing',
    description: 'Expert plumbing services for all your needs',
    icon: require('@/attached_assets/generated_images/plumbing_category_icon.png'),
    price: 80,
    duration: '1-2 hours',
    rating: 4.8,
    reviews: 324,
  },
  {
    id: '2',
    name: 'Electrical',
    description: 'Licensed electricians for safe installations',
    icon: require('@/attached_assets/generated_images/electrical_category_icon.png'),
    price: 90,
    duration: '1-3 hours',
    rating: 4.9,
    reviews: 512,
  },
  {
    id: '3',
    name: 'Cleaning',
    description: 'Professional cleaning services',
    icon: require('@/attached_assets/generated_images/cleaning_category_icon.png'),
    price: 60,
    duration: '2-4 hours',
    rating: 4.7,
    reviews: 789,
  },
  {
    id: '4',
    name: 'AC Repair',
    description: 'AC installation, repair, and maintenance',
    icon: require('@/attached_assets/generated_images/ac_repair_category_icon.png'),
    price: 100,
    duration: '1-2 hours',
    rating: 4.8,
    reviews: 445,
  },
  {
    id: '5',
    name: 'Painting',
    description: 'Interior and exterior painting services',
    icon: require('@/attached_assets/generated_images/painting_category_icon.png'),
    price: 120,
    duration: '4-8 hours',
    rating: 4.6,
    reviews: 267,
  },
  {
    id: '6',
    name: 'Carpentry',
    description: 'Custom woodwork and furniture repair',
    icon: require('@/attached_assets/generated_images/carpentry_category_icon.png'),
    price: 85,
    duration: '2-4 hours',
    rating: 4.7,
    reviews: 198,
  },
  {
    id: '7',
    name: 'Gardening',
    description: 'Lawn care and garden maintenance',
    icon: require('@/attached_assets/generated_images/gardening_category_icon.png'),
    price: 70,
    duration: '2-3 hours',
    rating: 4.5,
    reviews: 156,
  },
  {
    id: '8',
    name: 'Auto Repair',
    description: 'Mobile mechanic services',
    icon: require('@/attached_assets/generated_images/auto_repair_category_icon.png'),
    price: 110,
    duration: '1-4 hours',
    rating: 4.8,
    reviews: 334,
  },
];
