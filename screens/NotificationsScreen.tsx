import React from 'react';
import { StyleSheet, View, Pressable, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { MOCK_NOTIFICATIONS } from '@/data/notifications';

export default function NotificationsScreen() {
  const { theme } = useTheme();

  const getIconForType = (type: string) => {
    switch (type) {
      case 'booking':
        return 'calendar';
      case 'payment':
        return 'credit-card';
      case 'status':
        return 'info';
      case 'promo':
        return 'tag';
      default:
        return 'bell';
    }
  };

  if (MOCK_NOTIFICATIONS.length === 0) {
    return (
      <ScreenScrollView contentContainerStyle={styles.container}>
        <View style={styles.emptyState}>
          <Image
            source={require('@/attached_assets/generated_images/empty_notifications_illustration.png')}
            style={styles.emptyImage}
            resizeMode="contain"
          />
          <ThemedText style={styles.emptyTitle}>No Notifications</ThemedText>
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            You're all caught up! Check back later for updates.
          </ThemedText>
        </View>
      </ScreenScrollView>
    );
  }

  return (
    <ScreenScrollView contentContainerStyle={styles.container}>
      {MOCK_NOTIFICATIONS.map(notification => (
        <Pressable
          key={notification.id}
          style={({ pressed }) => [
            styles.notificationCard,
            { backgroundColor: notification.read ? theme.backgroundSecondary : theme.backgroundSecondary + 'CC' },
            Shadows.small,
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.iconContainer, { backgroundColor: theme.primary + '20' }]}>
            <Feather name={getIconForType(notification.type)} size={20} color={theme.primary} />
          </View>
          <View style={styles.content}>
            <View style={styles.header}>
              <ThemedText style={styles.title}>{notification.title}</ThemedText>
              {!notification.read ? (
                <View style={[styles.unreadDot, { backgroundColor: theme.primary }]} />
              ) : null}
            </View>
            <ThemedText style={[styles.message, { color: theme.textSecondary }]}>
              {notification.message}
            </ThemedText>
            <ThemedText style={[styles.time, { color: theme.textSecondary }]}>
              {new Date(notification.timestamp).toLocaleString()}
            </ThemedText>
          </View>
        </Pressable>
      ))}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  notificationCard: {
    flexDirection: 'row',
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  pressed: {
    opacity: 0.7,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.xs,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.sm,
  },
  message: {
    fontSize: 14,
    marginBottom: Spacing.sm,
  },
  time: {
    fontSize: 12,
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
