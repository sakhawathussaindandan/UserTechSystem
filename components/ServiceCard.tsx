import React from 'react';
import { View, StyleSheet, Image, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from './ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';
import type { Service } from '@/data/services';

interface ServiceCardProps {
  service: Service;
  onPress: () => void;
}

export function ServiceCard({ service, onPress }: ServiceCardProps) {
  const { theme } = useTheme();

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
      <View style={styles.iconContainer}>
        <Image source={service.icon} style={styles.icon} resizeMode="contain" />
      </View>
      <ThemedText style={styles.name} numberOfLines={1}>
        {service.name}
      </ThemedText>
      <View style={styles.ratingContainer}>
        <Feather name="star" size={14} color={theme.primary} />
        <ThemedText style={styles.rating}>{service.rating}</ThemedText>
        <ThemedText style={[styles.reviews, { color: theme.textSecondary }]}>
          ({service.reviews})
        </ThemedText>
      </View>
      <ThemedText style={[styles.price, { color: theme.primary }]}>
        ${service.price}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  pressed: {
    opacity: 0.7,
  },
  iconContainer: {
    width: 64,
    height: 64,
    marginBottom: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 48,
    height: 48,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: Spacing.xs,
  },
  reviews: {
    fontSize: 12,
    marginLeft: Spacing.xs,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
});
