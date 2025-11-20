import React from 'react';
import { StyleSheet, View, Pressable, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';

interface SettingsItemProps {
  icon: string;
  title: string;
  onPress: () => void;
  showChevron?: boolean;
}

function SettingsItem({ icon, title, onPress, showChevron = true }: SettingsItemProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.settingsItem,
        { backgroundColor: theme.backgroundSecondary },
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.settingsItemLeft}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + '20' }]}>
          <Feather name={icon as any} size={20} color={theme.primary} />
        </View>
        <ThemedText style={styles.settingsItemText}>{title}</ThemedText>
      </View>
      {showChevron ? (
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      ) : null}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { theme } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  return (
    <ScreenScrollView contentContainerStyle={styles.container}>
      <View style={[styles.profileCard, { backgroundColor: theme.backgroundSecondary }, Shadows.small]}>
        <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
          <ThemedText style={[styles.avatarText, { color: theme.buttonText }]}>
            {user?.name?.charAt(0) || 'U'}
          </ThemedText>
        </View>
        <ThemedText style={styles.name}>{user?.name || 'User'}</ThemedText>
        <ThemedText style={[styles.email, { color: theme.textSecondary }]}>
          {user?.email || 'user@example.com'}
        </ThemedText>
      </View>

      <ThemedText style={styles.sectionTitle}>Account</ThemedText>
      <SettingsItem
        icon="user"
        title="Edit Profile"
        onPress={() => Alert.alert('Info', 'Edit profile feature coming soon')}
      />
      <SettingsItem
        icon="credit-card"
        title="Payment Methods"
        onPress={() => Alert.alert('Info', 'Payment methods feature coming soon')}
      />
      <SettingsItem
        icon="map-pin"
        title="Saved Addresses"
        onPress={() => Alert.alert('Info', 'Saved addresses feature coming soon')}
      />

      <ThemedText style={styles.sectionTitle}>Preferences</ThemedText>
      <SettingsItem
        icon="bell"
        title="Notifications"
        onPress={() => Alert.alert('Info', 'Notification settings coming soon')}
      />
      <SettingsItem
        icon="shield"
        title="Privacy & Security"
        onPress={() => Alert.alert('Info', 'Privacy settings coming soon')}
      />

      <ThemedText style={styles.sectionTitle}>Support</ThemedText>
      <SettingsItem
        icon="help-circle"
        title="Help Center"
        onPress={() => Alert.alert('Info', 'Help center coming soon')}
      />
      <SettingsItem
        icon="message-circle"
        title="Contact Support"
        onPress={() => Alert.alert('Info', 'Contact support coming soon')}
      />
      <SettingsItem
        icon="star"
        title="Rate the App"
        onPress={() => Alert.alert('Info', 'Rate the app feature coming soon')}
      />

      <Button
        variant="outline"
        onPress={handleLogout}
        style={[styles.logoutButton, { borderColor: theme.error }]}
      >
        <ThemedText style={{ color: theme.error }}>Logout</ThemedText>
      </Button>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
  },
  profileCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  email: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  settingsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  pressed: {
    opacity: 0.7,
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.xs,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  settingsItemText: {
    fontSize: 16,
    fontWeight: '500',
  },
  logoutButton: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
});
