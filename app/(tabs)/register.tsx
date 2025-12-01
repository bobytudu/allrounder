import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [formData, setFormData] = useState({
    businessName: '',
    category: '',
    subcategory: '',
    ownerName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    description: '',
  });

  const categories = [
    { name: 'Home Services', subcategories: ['Plumber', 'Electrician', 'Carpenter', 'Painter'] },
    { name: 'Automotive', subcategories: ['Mechanic', 'Car Wash', 'Tyre Shop'] },
    { name: 'Professional Services', subcategories: ['Advocate', 'Accountant', 'Consultant'] },
    { name: 'Healthcare', subcategories: ['Doctor', 'Dentist', 'Physiotherapist'] },
  ];

  const handleSubmit = () => {
    // Validate form
    if (!formData.businessName || !formData.category || !formData.phone) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // In a real app, this would save to a database
    Alert.alert('Success', 'Business registered successfully!', [
      {
        text: 'OK',
        onPress: () => {
          // Reset form
          setFormData({
            businessName: '',
            category: '',
            subcategory: '',
            ownerName: '',
            phone: '',
            email: '',
            address: '',
            city: '',
            state: '',
            pincode: '',
            description: '',
          });
        },
      },
    ]);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>Register Your Business</ThemedText>
        <ThemedText style={styles.subtitle}>Fill in the details to create your business profile</ThemedText>
      </ThemedView>

      <ThemedView style={styles.form}>
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Business Information</ThemedText>
          
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Business Name *</ThemedText>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="Enter business name"
              placeholderTextColor={colors.tabIconDefault}
              value={formData.businessName}
              onChangeText={(text) => setFormData({ ...formData, businessName: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Category *</ThemedText>
            <View style={styles.chipContainer}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.name}
                  style={[
                    styles.chip,
                    formData.category === cat.name && { backgroundColor: colors.tint },
                    { borderColor: colors.tint }
                  ]}
                  onPress={() => setFormData({ ...formData, category: cat.name, subcategory: '' })}
                >
                  <Text style={[
                    styles.chipText,
                    { color: formData.category === cat.name ? '#FFFFFF' : colors.text }
                  ]}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {formData.category && (
            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>Subcategory *</ThemedText>
              <View style={styles.chipContainer}>
                {categories.find(c => c.name === formData.category)?.subcategories.map((sub) => (
                  <TouchableOpacity
                    key={sub}
                    style={[
                      styles.chip,
                      formData.subcategory === sub && { backgroundColor: colors.tint },
                      { borderColor: colors.tint }
                    ]}
                    onPress={() => setFormData({ ...formData, subcategory: sub })}
                  >
                    <Text style={[
                      styles.chipText,
                      { color: formData.subcategory === sub ? '#FFFFFF' : colors.text }
                    ]}>
                      {sub}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Description</ThemedText>
            <TextInput
              style={[styles.input, styles.textArea, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="Describe your business and services"
              placeholderTextColor={colors.tabIconDefault}
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Contact Information</ThemedText>
          
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Owner Name</ThemedText>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="Enter owner name"
              placeholderTextColor={colors.tabIconDefault}
              value={formData.ownerName}
              onChangeText={(text) => setFormData({ ...formData, ownerName: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Phone Number *</ThemedText>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="+91 98765 43210"
              placeholderTextColor={colors.tabIconDefault}
              value={formData.phone}
              onChangeText={(text) => setFormData({ ...formData, phone: text })}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Email</ThemedText>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="business@example.com"
              placeholderTextColor={colors.tabIconDefault}
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Address</ThemedText>
          
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Street Address</ThemedText>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="Enter street address"
              placeholderTextColor={colors.tabIconDefault}
              value={formData.address}
              onChangeText={(text) => setFormData({ ...formData, address: text })}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <ThemedText style={styles.label}>City</ThemedText>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                placeholder="City"
                placeholderTextColor={colors.tabIconDefault}
                value={formData.city}
                onChangeText={(text) => setFormData({ ...formData, city: text })}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <ThemedText style={styles.label}>State</ThemedText>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                placeholder="State"
                placeholderTextColor={colors.tabIconDefault}
                value={formData.state}
                onChangeText={(text) => setFormData({ ...formData, state: text })}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>PIN Code</ThemedText>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="123456"
              placeholderTextColor={colors.tabIconDefault}
              value={formData.pincode}
              onChangeText={(text) => setFormData({ ...formData, pincode: text })}
              keyboardType="number-pad"
              maxLength={6}
            />
          </View>
        </View>

        <TouchableOpacity style={[styles.submitButton, { backgroundColor: colors.tint }]} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Register Business</Text>
        </TouchableOpacity>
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
  form: {
    padding: 20,
    paddingTop: 0,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
    fontSize: 18,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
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
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  submitButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
