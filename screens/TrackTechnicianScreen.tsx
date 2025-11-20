import React from 'react';
import { StyleSheet, View, Pressable, Linking } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { MOCK_BOOKINGS } from '@/data/bookings';

const HEADER_HEIGHT = 64;

export default function TrackTechnicianScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const route = useRoute();
  const { bookingId } = route.params as { bookingId: string };

  const booking = MOCK_BOOKINGS.find(b => b.id === bookingId);

  if (!booking || !booking.technician) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Booking not found</ThemedText>
      </ThemedView>
    );
  }

  const handleCall = () => {
    Linking.openURL(`tel:${booking.technician!.phone}`);
  };

  const handleNavigate = () => {
    const { latitude, longitude } = booking.location;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.mapPlaceholder, { backgroundColor: theme.backgroundSecondary, marginTop: HEADER_HEIGHT }]}>
        <Feather name="map" size={48} color={theme.textSecondary} />
        <ThemedText style={[styles.mapText, { color: theme.textSecondary }]}>
          Map view would appear here
        </ThemedText>
      </View>

      <View style={[styles.detailsCard, { backgroundColor: theme.backgroundRoot }, Shadows.large]}>
        <View style={[styles.statusBadge, { backgroundColor: theme.primary + '20' }]}>
          <ThemedText style={[styles.statusText, { color: theme.primary }]}>
            On the Way
          </ThemedText>
        </View>

        <View style={styles.technicianInfo}>
          <View style={[styles.technicianAvatar, { backgroundColor: theme.primary }]}>
            <ThemedText style={[styles.avatarText, { color: theme.buttonText }]}>
              {booking.technician.name.charAt(0)}
            </ThemedText>
          </View>
          <View style={styles.technicianDetails}>
            <ThemedText style={styles.technicianName}>{booking.technician.name}</ThemedText>
            <View style={styles.rating}>
              <Feather name="star" size={14} color={theme.primary} />
              <ThemedText style={styles.ratingText}>{booking.technician.rating}</ThemedText>
            </View>
          </View>
          <Pressable
            style={[styles.callButton, { backgroundColor: theme.primary }]}
            onPress={handleCall}
          >
            <Feather name="phone" size={20} color={theme.buttonText} />
          </Pressable>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.divider }]} />

        <View style={styles.infoRow}>
          <Feather name="clock" size={16} color={theme.textSecondary} />
          <ThemedText style={[styles.infoText, { color: theme.textSecondary }]}>
            Estimated arrival: 15 minutes
          </ThemedText>
        </View>

        <View style={styles.infoRow}>
          <Feather name="map-pin" size={16} color={theme.textSecondary} />
          <ThemedText style={[styles.infoText, { color: theme.textSecondary }]} numberOfLines={2}>
            {booking.location.address}
          </ThemedText>
        </View>

        <Button onPress={handleNavigate} style={styles.navigateButton}>
          Navigate via Google Maps
        </Button>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    marginTop: Spacing.md,
    fontSize: 14,
  },
  detailsCard: {
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
    padding: Spacing.xl,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    marginBottom: Spacing.lg,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  technicianInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  technicianAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
  },
  technicianDetails: {
    flex: 1,
  },
  technicianName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: Spacing.xs,
  },
  callButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    marginBottom: Spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  infoText: {
    fontSize: 14,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  navigateButton: {
    marginTop: Spacing.md,
  },
});
