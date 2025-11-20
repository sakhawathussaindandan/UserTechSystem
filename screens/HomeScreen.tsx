import React, { useState } from 'react';
import { StyleSheet, View, TextInput } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ServiceCard } from '@/components/ServiceCard';
import { useTheme } from '@/hooks/useTheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spacing, BorderRadius } from '@/constants/theme';
import { SERVICES } from '@/data/services';
import type { HomeStackParamList } from '@/navigation/HomeStackNavigator';

const HEADER_HEIGHT = 64;

export default function HomeScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = SERVICES.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScreenScrollView contentContainerStyle={[styles.container, { paddingTop: HEADER_HEIGHT + Spacing.xl }]}>
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <Feather name="map-pin" size={20} color={theme.primary} />
          <ThemedText style={styles.locationText}>New York, NY</ThemedText>
        </View>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
        <Feather name="search" size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search services..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ThemedText style={styles.sectionTitle}>Our Services</ThemedText>

      <View style={styles.grid}>
        {filteredServices.map(service => (
          <View key={service.id} style={styles.gridItem}>
            <ServiceCard
              service={service}
              onPress={() => navigation.navigate('ServiceDetails', { serviceId: service.id })}
            />
          </View>
        ))}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    marginBottom: Spacing.xl,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: Spacing.md,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: Spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.sm,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: Spacing.sm,
  },
});
