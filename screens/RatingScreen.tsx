import React, { useState } from 'react';
import { StyleSheet, View, Pressable, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { ThemedText } from '@/components/ThemedText';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/constants/theme';
import { MOCK_BOOKINGS } from '@/data/bookings';

export default function RatingScreen() {
  const { theme } = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const { bookingId } = route.params as { bookingId: string };

  const booking = MOCK_BOOKINGS.find(b => b.id === bookingId);

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmit = () => {
    if (rating === 0) {
      Alert.alert('Error', 'Please select a rating');
      return;
    }

    Alert.alert(
      'Thank You!',
      'Your feedback has been submitted successfully.',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <ScreenKeyboardAwareScrollView contentContainerStyle={styles.container}>
      <ThemedText style={styles.title}>Rate Your Service</ThemedText>
      <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
        How was your experience with {booking?.serviceName || 'our service'}?
      </ThemedText>

      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Pressable
            key={star}
            onPress={() => setRating(star)}
            style={styles.starButton}
          >
            <Feather
              name={star <= rating ? 'star' : 'star'}
              size={40}
              color={star <= rating ? theme.primary : theme.border}
              fill={star <= rating ? theme.primary : 'transparent'}
            />
          </Pressable>
        ))}
      </View>

      {rating > 0 ? (
        <ThemedText style={[styles.ratingLabel, { color: theme.primary }]}>
          {rating === 1 && 'Poor'}
          {rating === 2 && 'Fair'}
          {rating === 3 && 'Good'}
          {rating === 4 && 'Very Good'}
          {rating === 5 && 'Excellent'}
        </ThemedText>
      ) : null}

      <Input
        label="Write a Review (Optional)"
        placeholder="Share your experience..."
        value={review}
        onChangeText={setReview}
        multiline
        numberOfLines={5}
        style={styles.textArea}
      />

      {booking?.technician ? (
        <View style={[styles.technicianInfo, { backgroundColor: theme.backgroundSecondary }]}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <ThemedText style={[styles.avatarText, { color: theme.buttonText }]}>
              {booking.technician.name.charAt(0)}
            </ThemedText>
          </View>
          <View>
            <ThemedText style={styles.technicianLabel}>Your Technician</ThemedText>
            <ThemedText style={styles.technicianName}>{booking.technician.name}</ThemedText>
          </View>
        </View>
      ) : null}

      <Button onPress={handleSubmit} style={styles.submitButton}>
        Submit Review
      </Button>

      <Button variant="outline" onPress={() => navigation.goBack()} style={styles.skipButton}>
        Skip for Now
      </Button>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: Spacing['3xl'],
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  starButton: {
    padding: Spacing.sm,
  },
  ratingLabel: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  textArea: {
    height: 120,
    paddingTop: Spacing.md,
  },
  technicianInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
  },
  technicianLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: Spacing.xs,
  },
  technicianName: {
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    marginBottom: Spacing.md,
  },
  skipButton: {
    marginBottom: Spacing.xl,
  },
});
