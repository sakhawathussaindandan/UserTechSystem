import React, { useState } from 'react';
import { StyleSheet, View, Pressable, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { BookingCard } from '@/components/BookingCard';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/constants/theme';
import { MOCK_BOOKINGS } from '@/data/bookings';
import type { BookingsStackParamList } from '@/navigation/BookingsStackNavigator';

export default function BookingsScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<BookingsStackParamList>>();
  const [selectedTab, setSelectedTab] = useState<'active' | 'completed'>('active');

  const activeBookings = MOCK_BOOKINGS.filter(b => 
    ['pending', 'accepted', 'on-the-way', 'in-progress'].includes(b.status)
  );
  const completedBookings = MOCK_BOOKINGS.filter(b => 
    ['completed', 'cancelled'].includes(b.status)
  );

  const displayedBookings = selectedTab === 'active' ? activeBookings : completedBookings;

  return (
    <ScreenScrollView contentContainerStyle={styles.container}>
      <View style={styles.tabs}>
        <Pressable
          style={[
            styles.tab,
            selectedTab === 'active' && [styles.tabActive, { borderBottomColor: theme.primary }],
          ]}
          onPress={() => setSelectedTab('active')}
        >
          <ThemedText style={[
            styles.tabText,
            selectedTab === 'active' && [styles.tabTextActive, { color: theme.primary }],
          ]}>
            Active ({activeBookings.length})
          </ThemedText>
        </Pressable>
        <Pressable
          style={[
            styles.tab,
            selectedTab === 'completed' && [styles.tabActive, { borderBottomColor: theme.primary }],
          ]}
          onPress={() => setSelectedTab('completed')}
        >
          <ThemedText style={[
            styles.tabText,
            selectedTab === 'completed' && [styles.tabTextActive, { color: theme.primary }],
          ]}>
            Completed ({completedBookings.length})
          </ThemedText>
        </Pressable>
      </View>

      {displayedBookings.length === 0 ? (
        <View style={styles.emptyState}>
          <Image
            source={require('@/attached_assets/generated_images/empty_bookings_illustration.png')}
            style={styles.emptyImage}
            resizeMode="contain"
          />
          <ThemedText style={styles.emptyTitle}>No Bookings Yet</ThemedText>
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            {selectedTab === 'active'
              ? 'You have no active bookings at the moment'
              : 'You haven\'t completed any bookings yet'}
          </ThemedText>
        </View>
      ) : (
        displayedBookings.map(booking => (
          <BookingCard
            key={booking.id}
            booking={booking}
            onPress={() => {
              if (booking.status === 'on-the-way' || booking.status === 'in-progress') {
                navigation.navigate('TrackTechnician', { bookingId: booking.id });
              } else if (booking.status === 'completed' && !booking.rating) {
                navigation.navigate('Rating', { bookingId: booking.id });
              }
            }}
          />
        ))
      )}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  tabTextActive: {
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['5xl'],
  },
  emptyImage: {
    width: 200,
    height: 200,
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
