export type BookingStatus = 'pending' | 'accepted' | 'on-the-way' | 'in-progress' | 'completed' | 'cancelled';

export interface Technician {
  id: string;
  name: string;
  rating: number;
  phone: string;
  photo?: string;
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  status: BookingStatus;
  date: string;
  time: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  price: number;
  paymentMethod: 'cash' | 'card';
  technician?: Technician;
  rating?: number;
  review?: string;
  createdAt: string;
}

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: '1',
    serviceId: '1',
    serviceName: 'Plumbing',
    status: 'on-the-way',
    date: new Date().toISOString(),
    time: '14:00',
    location: {
      address: '123 Main St, New York, NY 10001',
      latitude: 40.7580,
      longitude: -73.9855,
    },
    price: 80,
    paymentMethod: 'card',
    technician: {
      id: 't1',
      name: 'Mike Johnson',
      rating: 4.9,
      phone: '+1234567890',
      currentLocation: {
        latitude: 40.7560,
        longitude: -73.9870,
      },
    },
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '2',
    serviceId: '3',
    serviceName: 'Cleaning',
    status: 'completed',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    time: '10:00',
    location: {
      address: '456 Oak Ave, Brooklyn, NY 11201',
      latitude: 40.6940,
      longitude: -73.9870,
    },
    price: 60,
    paymentMethod: 'cash',
    technician: {
      id: 't2',
      name: 'Sarah Williams',
      rating: 4.8,
      phone: '+1234567891',
    },
    rating: 5,
    review: 'Excellent service! Very professional and thorough.',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
];
