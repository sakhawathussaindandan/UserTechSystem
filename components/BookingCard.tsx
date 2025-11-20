import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from './ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, Shadows, Colors } from '@/constants/theme';
import type { Booking, BookingStatus } from '@/data/bookings';

interface BookingCardProps {
  booking: Booking;
  onPress: () => void;
}

const STATUS_COLORS: Record<BookingStatus, string> = {
  'pending': Colors.light.warning,
  'accepted': Colors.light.primary,
  'on-the-way': Colors.light.primary,
  'in-progress': Colors.light.primary,
  'completed': Colors.light.success,
  'cancelled': Colors.light.error,
};

const STATUS_LABELS: Record<BookingStatus, string> = {
  'pending': 'Pending',
  'accepted': 'Accepted',
  'on-the-way': 'On the Way',
  'in-progress': 'In Progress',
  'completed': 'Completed',
  'cancelled': 'Cancelled',
};

export function BookingCard({ booking, onPress }: BookingCardProps) {
  const { theme } = useTheme();
  const statusColor = STATUS_COLORS[booking.status];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.backgroundSecondary },
        Shadows.small,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.header}>
        <View style={styles.serviceInfo}>
          <ThemedText style={styles.serviceName}>{booking.serviceName}</ThemedText>
          <ThemedText style={[styles.dateTime, { color: theme.textSecondary }]}>
            {new Date(booking.date).toLocaleDateString()} at {booking.time}
          </ThemedText>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
          <ThemedText style={[styles.statusText, { color: statusColor }]}>
            {STATUS_LABELS[booking.status]}
          </ThemedText>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: theme.divider }]} />

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Feather name="map-pin" size={16} color={theme.textSecondary} />
          <ThemedText style={[styles.detailText, { color: theme.textSecondary }]} numberOfLines={1}>
            {booking.location.address}
          </ThemedText>
        </View>
        {booking.technician && (
          <View style={styles.detailRow}>
            <Feather name="user" size={16} color={theme.textSecondary} />
            <ThemedText style={[styles.detailText, { color: theme.textSecondary }]}>
              {booking.technician.name}
            </ThemedText>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <ThemedText style={[styles.price, { color: theme.primary }]}>
          ${booking.price}
        </ThemedText>
        <View style={styles.paymentBadge}>
          <Feather
            name={booking.paymentMethod === 'cash' ? 'dollar-sign' : 'credit-card'}
            size={14}
            color={theme.textSecondary}
          />
          <ThemedText style={[styles.paymentText, { color: theme.textSecondary }]}>
            {booking.paymentMethod === 'cash' ? 'Cash' : 'Card'}
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  pressed: {
    opacity: 0.7,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  serviceInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  dateTime: {
    fontSize: 14,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginBottom: Spacing.md,
  },
  details: {
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  detailText: {
    fontSize: 14,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
  },
  paymentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: 14,
    marginLeft: Spacing.xs,
  },
});
