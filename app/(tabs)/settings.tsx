import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

import { useTheme } from '@/context/ThemeContext';

export default function SettingsScreen() {
  const { theme, setTheme } = useTheme();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: false,
    locationServices: true,
    publicProfile: true,
    showPhone: true,
    showEmail: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const toggleTheme = (value: boolean) => {
    setTheme(value ? 'dark' : 'light');
  };

  const handleClearCache = () => {
    Alert.alert('Clear Cache', 'Are you sure you want to clear the cache?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: () => Alert.alert('Success', 'Cache cleared successfully') },
    ]);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => Alert.alert('Logged Out', 'You have been logged out') },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => Alert.alert('Account Deleted', 'Your account has been deleted') },
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>Settings</ThemedText>
        <ThemedText style={styles.subtitle}>Manage your app preferences</ThemedText>
      </ThemedView>

      <ThemedView style={styles.content}>
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Notifications</ThemedText>
          
          <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
            <View style={styles.settingInfo}>
              <IconSymbol name="bell.fill" size={24} color={colors.tint} />
              <View style={styles.settingText}>
                <ThemedText style={styles.settingLabel}>Push Notifications</ThemedText>
                <ThemedText style={styles.settingDescription}>Receive notifications about new messages</ThemedText>
              </View>
            </View>
            <Switch
              value={settings.notifications}
              onValueChange={() => handleToggle('notifications')}
              trackColor={{ false: '#767577', true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
            <View style={styles.settingInfo}>
              <IconSymbol name="envelope.fill" size={24} color={colors.tint} />
              <View style={styles.settingText}>
                <ThemedText style={styles.settingLabel}>Email Notifications</ThemedText>
                <ThemedText style={styles.settingDescription}>Receive email updates</ThemedText>
              </View>
            </View>
            <Switch
              value={settings.emailNotifications}
              onValueChange={() => handleToggle('emailNotifications')}
              trackColor={{ false: '#767577', true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Privacy</ThemedText>
          
          <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
            <View style={styles.settingInfo}>
              <IconSymbol name="eye.fill" size={24} color={colors.tint} />
              <View style={styles.settingText}>
                <ThemedText style={styles.settingLabel}>Public Profile</ThemedText>
                <ThemedText style={styles.settingDescription}>Make your profile visible to everyone</ThemedText>
              </View>
            </View>
            <Switch
              value={settings.publicProfile}
              onValueChange={() => handleToggle('publicProfile')}
              trackColor={{ false: '#767577', true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
            <View style={styles.settingInfo}>
              <IconSymbol name="phone.fill" size={24} color={colors.tint} />
              <View style={styles.settingText}>
                <ThemedText style={styles.settingLabel}>Show Phone Number</ThemedText>
                <ThemedText style={styles.settingDescription}>Display phone on profile</ThemedText>
              </View>
            </View>
            <Switch
              value={settings.showPhone}
              onValueChange={() => handleToggle('showPhone')}
              trackColor={{ false: '#767577', true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
            <View style={styles.settingInfo}>
              <IconSymbol name="envelope.fill" size={24} color={colors.tint} />
              <View style={styles.settingText}>
                <ThemedText style={styles.settingLabel}>Show Email</ThemedText>
                <ThemedText style={styles.settingDescription}>Display email on profile</ThemedText>
              </View>
            </View>
            <Switch
              value={settings.showEmail}
              onValueChange={() => handleToggle('showEmail')}
              trackColor={{ false: '#767577', true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>App Settings</ThemedText>
          
          <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
            <View style={styles.settingInfo}>
              <IconSymbol name="location.fill" size={24} color={colors.tint} />
              <View style={styles.settingText}>
                <ThemedText style={styles.settingLabel}>Location Services</ThemedText>
                <ThemedText style={styles.settingDescription}>Enable location-based search</ThemedText>
              </View>
            </View>
            <Switch
              value={settings.locationServices}
              onValueChange={() => handleToggle('locationServices')}
              trackColor={{ false: '#767577', true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
            <View style={styles.settingInfo}>
              <IconSymbol name="moon.fill" size={24} color={colors.tint} />
              <View style={styles.settingText}>
                <ThemedText style={styles.settingLabel}>Dark Mode</ThemedText>
                <ThemedText style={styles.settingDescription}>Use dark theme</ThemedText>
              </View>
            </View>
            <Switch
              value={theme === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: '#767577', true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Data & Storage</ThemedText>
          
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: colors.card }]}
            onPress={handleClearCache}
          >
            <IconSymbol name="trash.fill" size={24} color={colors.tint} />
            <View style={styles.actionButtonText}>
              <ThemedText style={styles.actionLabel}>Clear Cache</ThemedText>
              <ThemedText style={styles.actionDescription}>Free up storage space</ThemedText>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.tabIconDefault} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>About</ThemedText>
          
          <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
            <View style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>Version</ThemedText>
              <ThemedText style={styles.infoValue}>1.0.0</ThemedText>
            </View>
            <View style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>Build</ThemedText>
              <ThemedText style={styles.infoValue}>100</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Account Actions</ThemedText>
          
          <TouchableOpacity 
            style={[styles.dangerButton, { backgroundColor: colors.card }]}
            onPress={handleLogout}
          >
            <IconSymbol name="arrow.right.square.fill" size={24} color="#FF9800" />
            <Text style={styles.dangerButtonText}>Logout</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.dangerButton, { backgroundColor: colors.card }]}
            onPress={handleDeleteAccount}
          >
            <IconSymbol name="trash.fill" size={24} color="#F44336" />
            <Text style={[styles.dangerButtonText, { color: '#F44336' }]}>Delete Account</Text>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  content: {
    padding: 20,
    paddingTop: 0,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
    fontSize: 18,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    opacity: 0.6,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionButtonText: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  actionDescription: {
    fontSize: 12,
    opacity: 0.6,
  },
  infoCard: {
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    opacity: 0.6,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF9800',
  },
});
