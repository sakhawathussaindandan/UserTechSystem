import React, { useRef, useState } from 'react';
import { View, StyleSheet, Image, FlatList, Dimensions, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { Spacing, BorderRadius } from '@/constants/theme';
import type { AuthStackParamList } from '@/navigation/AuthNavigator';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Browse Services',
    description: 'Explore a wide range of professional services at your fingertips',
    image: require('@/attached_assets/generated_images/onboarding_illustration_browse_services.png'),
  },
  {
    id: '2',
    title: 'Book & Track',
    description: 'Book services easily and track your technician in real-time',
    image: require('@/attached_assets/generated_images/onboarding_illustration_track_service.png'),
  },
  {
    id: '3',
    title: 'Rate Experience',
    description: 'Share your feedback and help us improve our services',
    image: require('@/attached_assets/generated_images/onboarding_illustration_rate_experience.png'),
  },
];

export default function WelcomeScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { skipOnboarding } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    }
  };

  const handleSkip = () => {
    skipOnboarding();
    navigation.navigate('Login');
  };

  const handleGetStarted = () => {
    skipOnboarding();
    navigation.navigate('Register');
  };

  return (
    <ThemedView style={styles.container}>
      <Pressable style={styles.skipButton} onPress={handleSkip}>
        <ThemedText style={[styles.skipText, { color: theme.primary }]}>
          Skip
        </ThemedText>
      </Pressable>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <Image source={item.image} style={styles.image} resizeMode="contain" />
            <ThemedText style={styles.title}>{item.title}</ThemedText>
            <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
              {item.description}
            </ThemedText>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                {
                  backgroundColor: index === currentIndex ? theme.primary : theme.border,
                  width: index === currentIndex ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        {currentIndex === SLIDES.length - 1 ? (
          <Button onPress={handleGetStarted} style={styles.button}>
            Get Started
          </Button>
        ) : (
          <Button onPress={handleNext} style={styles.button}>
            Next
          </Button>
        )}

        <Pressable onPress={() => navigation.navigate('Login')}>
          <ThemedText style={[styles.loginText, { color: theme.textSecondary }]}>
            Already have an account?{' '}
            <ThemedText style={{ color: theme.primary }}>Log In</ThemedText>
          </ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: Spacing['5xl'],
    right: Spacing.xl,
    zIndex: 1,
    padding: Spacing.sm,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '600',
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing['3xl'],
  },
  image: {
    width: 240,
    height: 240,
    marginBottom: Spacing['3xl'],
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['5xl'],
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
    height: 8,
  },
  paginationDot: {
    height: 8,
    borderRadius: BorderRadius.xs,
    marginHorizontal: Spacing.xs,
  },
  button: {
    marginBottom: Spacing.lg,
  },
  loginText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
