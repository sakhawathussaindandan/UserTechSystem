export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'booking' | 'payment' | 'status' | 'promo';
  read: boolean;
  timestamp: string;
  bookingId?: string;
}

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Technician on the way',
    message: 'Mike Johnson is on the way to your location. ETA: 15 minutes.',
    type: 'status',
    read: false,
    timestamp: new Date(Date.now() - 900000).toISOString(),
    bookingId: '1',
  },
  {
    id: '2',
    title: 'Booking confirmed',
    message: 'Your plumbing service has been confirmed for today at 2:00 PM.',
    type: 'booking',
    read: false,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    bookingId: '1',
  },
  {
    id: '3',
    title: 'Service completed',
    message: 'Your cleaning service has been completed. Please rate your experience.',
    type: 'status',
    read: true,
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    bookingId: '2',
  },
  {
    id: '4',
    title: 'Special offer',
    message: 'Get 20% off on your next electrical service. Use code: ELEC20',
    type: 'promo',
    read: true,
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
];
