import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    businessName: 'Quick Fix Plumbing',
    category: 'Home Services',
    subcategory: 'Plumber',
    ownerName: 'John Doe',
    phone: '+91 98765 43210',
    email: 'john@quickfix.com',
    address: '123 Main Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    description: 'Professional plumbing services with 10+ years of experience. Available 24/7 for emergency repairs.',
  });

  const handleSave = () => {
    Alert.alert('Success', 'Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ThemedView style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { backgroundColor: colors.tint }]}>
            <Text style={styles.avatarText}>{profile.businessName.charAt(0)}</Text>
          </View>
          <TouchableOpacity style={[styles.editAvatarButton, { backgroundColor: colors.tint }]}>
            <IconSymbol name="camera.fill" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        
        <ThemedText type="title" style={styles.businessName}>{profile.businessName}</ThemedText>
        <ThemedText style={styles.category}>{profile.subcategory} • {profile.category}</ThemedText>

        <TouchableOpacity
          style={[styles.editButton, { borderColor: colors.tint }]}
          onPress={() => setIsEditing(!isEditing)}
        >
          <IconSymbol name={isEditing ? "xmark" : "pencil"} size={16} color={colors.tint} />
          <Text style={[styles.editButtonText, { color: colors.tint }]}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Text>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.content}>
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Business Information</ThemedText>
          
          <View style={styles.infoRow}>
            <IconSymbol name="briefcase.fill" size={20} color={colors.tabIconDefault} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Business Name</ThemedText>
              {isEditing ? (
                <TextInput
                  style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                  value={profile.businessName}
                  onChangeText={(text) => setProfile({ ...profile, businessName: text })}
                />
              ) : (
                <ThemedText style={styles.infoValue}>{profile.businessName}</ThemedText>
              )}
            </View>
          </View>

          <View style={styles.infoRow}>
            <IconSymbol name="tag.fill" size={20} color={colors.tabIconDefault} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Category</ThemedText>
              <ThemedText style={styles.infoValue}>{profile.category} - {profile.subcategory}</ThemedText>
            </View>
          </View>

          <View style={styles.infoRow}>
            <IconSymbol name="text.alignleft" size={20} color={colors.tabIconDefault} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Description</ThemedText>
              {isEditing ? (
                <TextInput
                  style={[styles.input, styles.textArea, { backgroundColor: colors.card, color: colors.text }]}
                  value={profile.description}
                  onChangeText={(text) => setProfile({ ...profile, description: text })}
                  multiline
                  numberOfLines={4}
                />
              ) : (
                <ThemedText style={styles.infoValue}>{profile.description}</ThemedText>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Contact Information</ThemedText>
          
          <View style={styles.infoRow}>
            <IconSymbol name="person.fill" size={20} color={colors.tabIconDefault} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Owner Name</ThemedText>
              {isEditing ? (
                <TextInput
                  style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                  value={profile.ownerName}
                  onChangeText={(text) => setProfile({ ...profile, ownerName: text })}
                />
              ) : (
                <ThemedText style={styles.infoValue}>{profile.ownerName}</ThemedText>
              )}
            </View>
          </View>

          <View style={styles.infoRow}>
            <IconSymbol name="phone.fill" size={20} color={colors.tabIconDefault} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Phone</ThemedText>
              {isEditing ? (
                <TextInput
                  style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                  value={profile.phone}
                  onChangeText={(text) => setProfile({ ...profile, phone: text })}
                  keyboardType="phone-pad"
                />
              ) : (
                <ThemedText style={styles.infoValue}>{profile.phone}</ThemedText>
              )}
            </View>
          </View>

          <View style={styles.infoRow}>
            <IconSymbol name="envelope.fill" size={20} color={colors.tabIconDefault} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Email</ThemedText>
              {isEditing ? (
                <TextInput
                  style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                  value={profile.email}
                  onChangeText={(text) => setProfile({ ...profile, email: text })}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              ) : (
                <ThemedText style={styles.infoValue}>{profile.email}</ThemedText>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Address</ThemedText>
          
          <View style={styles.infoRow}>
            <IconSymbol name="location.fill" size={20} color={colors.tabIconDefault} />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Full Address</ThemedText>
              {isEditing ? (
                <>
                  <TextInput
                    style={[styles.input, { backgroundColor: colors.card, color: colors.text, marginBottom: 8 }]}
                    placeholder="Street Address"
                    value={profile.address}
                    onChangeText={(text) => setProfile({ ...profile, address: text })}
                  />
                  <View style={styles.row}>
                    <TextInput
                      style={[styles.input, { backgroundColor: colors.card, color: colors.text, flex: 1, marginRight: 8 }]}
                      placeholder="City"
                      value={profile.city}
                      onChangeText={(text) => setProfile({ ...profile, city: text })}
                    />
                    <TextInput
                      style={[styles.input, { backgroundColor: colors.card, color: colors.text, flex: 1 }]}
                      placeholder="State"
                      value={profile.state}
                      onChangeText={(text) => setProfile({ ...profile, state: text })}
                    />
                  </View>
                  <TextInput
                    style={[styles.input, { backgroundColor: colors.card, color: colors.text, marginTop: 8 }]}
                    placeholder="PIN Code"
                    value={profile.pincode}
                    onChangeText={(text) => setProfile({ ...profile, pincode: text })}
                    keyboardType="number-pad"
                  />
                </>
              ) : (
                <ThemedText style={styles.infoValue}>
                  {profile.address}, {profile.city}, {profile.state} - {profile.pincode}
                </ThemedText>
              )}
            </View>
          </View>
        </View>

        {isEditing && (
          <TouchableOpacity style={[styles.saveButton, { backgroundColor: colors.tint }]} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        )}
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
    alignItems: 'center',
    paddingTop: 10,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessName: {
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 16,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
    fontSize: 18,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
  },
  input: {
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
  },
  saveButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
