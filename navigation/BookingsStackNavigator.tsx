import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookingsScreen from '@/screens/BookingsScreen';
import TrackTechnicianScreen from '@/screens/TrackTechnicianScreen';
import RatingScreen from '@/screens/RatingScreen';
import { useTheme } from '@/hooks/useTheme';
import { getCommonScreenOptions } from '@/navigation/screenOptions';

export type BookingsStackParamList = {
  BookingsList: undefined;
  TrackTechnician: { bookingId: string };
  Rating: { bookingId: string };
};

const Stack = createNativeStackNavigator<BookingsStackParamList>();

export default function BookingsStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="BookingsList"
        component={BookingsScreen}
        options={{ headerTitle: 'My Bookings' }}
      />
      <Stack.Screen
        name="TrackTechnician"
        component={TrackTechnicianScreen}
        options={{ headerTitle: 'Track Technician', headerTransparent: true }}
      />
      <Stack.Screen
        name="Rating"
        component={RatingScreen}
        options={{ presentation: 'modal', headerTitle: 'Rate Your Service' }}
      />
    </Stack.Navigator>
  );
}
