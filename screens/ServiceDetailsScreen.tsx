import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { SERVICES } from '@/data/services';
import type { HomeStackParamList } from '@/navigation/HomeStackNavigator';

export default function ServiceDetailsScreen() {
  const { theme } = useTheme();
  const route = useRoute();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { serviceId } = route.params as { serviceId: string };

  const service = SERVICES.find(s => s.id === serviceId);

  if (!service) {
    return (
      <ScreenScrollView contentContainerStyle={styles.container}>
        <ThemedText>Service not found</ThemedText>
      </ScreenScrollView>
    );
  }

  return (
    <ScreenScrollView contentContainerStyle={styles.container}>
      <View style={[styles.imageContainer, { backgroundColor: theme.backgroundSecondary }]}>
        <Image source={service.icon} style={styles.icon} resizeMode="contain" />
      </View>

      <ThemedText style={styles.title}>{service.name}</ThemedText>
      
      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Feather name="star" size={20} color={theme.primary} />
          <ThemedText style={styles.statText}>{service.rating}</ThemedText>
          <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
            ({service.reviews} reviews)
          </ThemedText>
        </View>
        <View style={styles.stat}>
          <Feather name="clock" size={20} color={theme.primary} />
          <ThemedText style={styles.statText}>{service.duration}</ThemedText>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: theme.backgroundSecondary }, Shadows.small]}>
        <ThemedText style={styles.cardTitle}>Description</ThemedText>
        <ThemedText style={[styles.cardText, { color: theme.textSecondary }]}>
          {service.description}
        </ThemedText>
      </View>

      <View style={[styles.card, { backgroundColor: theme.backgroundSecondary }, Shadows.small]}>
        <ThemedText style={styles.cardTitle}>What's Included</ThemedText>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Feather name="check" size={16} color={theme.primary} />
            <ThemedText style={[styles.bulletText, { color: theme.textSecondary }]}>
              Professional technician
            </ThemedText>
          </View>
          <View style={styles.bulletItem}>
            <Feather name="check" size={16} color={theme.primary} />
            <ThemedText style={[styles.bulletText, { color: theme.textSecondary }]}>
              All necessary tools and equipment
            </ThemedText>
          </View>
          <View style={styles.bulletItem}>
            <Feather name="check" size={16} color={theme.primary} />
            <ThemedText style={[styles.bulletText, { color: theme.textSecondary }]}>
              Quality guarantee
            </ThemedText>
          </View>
          <View style={styles.bulletItem}>
            <Feather name="check" size={16} color={theme.primary} />
            <ThemedText style={[styles.bulletText, { color: theme.textSecondary }]}>
              Same-day service available
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <View>
          <ThemedText style={[styles.priceLabel, { color: theme.textSecondary }]}>
            Starting from
          </ThemedText>
          <ThemedText style={[styles.price, { color: theme.primary }]}>
            ${service.price}
          </ThemedText>
        </View>
        <Button
          onPress={() => navigation.navigate('BookingFlow', { serviceId })}
          style={styles.bookButton}
        >
          Book Now
        </Button>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  icon: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: Spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.xl,
  },
  statText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: Spacing.xs,
  },
  statLabel: {
    fontSize: 14,
    marginLeft: Spacing.xs,
  },
  card: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
  },
  bulletList: {
    gap: Spacing.md,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletText: {
    fontSize: 14,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  priceLabel: {
    fontSize: 14,
    marginBottom: Spacing.xs,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
  },
  bookButton: {
    flex: 1,
    marginLeft: Spacing.xl,
  },
});
