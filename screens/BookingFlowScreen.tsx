import React, { useState } from 'react';
import { StyleSheet, View, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { ThemedText } from '@/components/ThemedText';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius } from '@/constants/theme';
import { SERVICES } from '@/data/services';

export default function BookingFlowScreen() {
  const { theme } = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const { serviceId } = route.params as { serviceId: string };

  const service = SERVICES.find(s => s.id === serviceId);

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');

  const handleBooking = () => {
    if (!address) {
      Alert.alert('Error', 'Please enter your address');
      return;
    }

    Alert.alert(
      'Booking Confirmed',
      `Your ${service?.name || 'service'} booking has been confirmed for ${date.toLocaleDateString()}.`,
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
      <ThemedText style={styles.title}>Book {service?.name || 'Service'}</ThemedText>

      <View style={[styles.section, { backgroundColor: theme.backgroundSecondary }]}>
        <ThemedText style={styles.sectionTitle}>Service Details</ThemedText>
        <View style={styles.row}>
          <ThemedText style={[styles.label, { color: theme.textSecondary }]}>
            Service:
          </ThemedText>
          <ThemedText style={styles.value}>{service?.name}</ThemedText>
        </View>
        <View style={styles.row}>
          <ThemedText style={[styles.label, { color: theme.textSecondary }]}>
            Price:
          </ThemedText>
          <ThemedText style={[styles.value, { color: theme.primary }]}>
            ${service?.price}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.sectionTitle}>Date & Time</ThemedText>
      <Button
        variant="secondary"
        onPress={() => setShowDatePicker(true)}
        style={styles.dateButton}
      >
        {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Button>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="datetime"
          is24Hour={false}
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) {
              setDate(selectedDate);
            }
          }}
        />
      )}

      <Input
        label="Service Address"
        placeholder="Enter your address"
        value={address}
        onChangeText={setAddress}
        multiline
        numberOfLines={3}
        style={styles.textArea}
      />

      <Input
        label="Additional Notes (Optional)"
        placeholder="Any specific requirements or preferences"
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={3}
        style={styles.textArea}
      />

      <ThemedText style={styles.sectionTitle}>Payment Method</ThemedText>
      <View style={styles.paymentOptions}>
        <Button
          variant={paymentMethod === 'cash' ? 'primary' : 'outline'}
          onPress={() => setPaymentMethod('cash')}
          style={styles.paymentButton}
        >
          Cash
        </Button>
        <Button
          variant={paymentMethod === 'card' ? 'primary' : 'outline'}
          onPress={() => setPaymentMethod('card')}
          style={styles.paymentButton}
        >
          Card
        </Button>
      </View>

      <View style={[styles.summary, { backgroundColor: theme.backgroundSecondary }]}>
        <ThemedText style={styles.summaryTitle}>Booking Summary</ThemedText>
        <View style={styles.summaryRow}>
          <ThemedText style={{ color: theme.textSecondary }}>Subtotal</ThemedText>
          <ThemedText>${service?.price}</ThemedText>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.divider }]} />
        <View style={styles.summaryRow}>
          <ThemedText style={styles.totalLabel}>Total</ThemedText>
          <ThemedText style={[styles.totalValue, { color: theme.primary }]}>
            ${service?.price}
          </ThemedText>
        </View>
      </View>

      <Button onPress={handleBooking} style={styles.confirmButton}>
        Confirm Booking
      </Button>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: Spacing.xl,
  },
  section: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
  dateButton: {
    marginBottom: Spacing.lg,
  },
  textArea: {
    height: 80,
    paddingTop: Spacing.md,
  },
  paymentOptions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  paymentButton: {
    flex: 1,
  },
  summary: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  confirmButton: {
    marginBottom: Spacing.xl,
  },
});
