import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { businesses } from '@/constants/data';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ExploreScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Home Services', 'Automotive', 'Professional Services', 'Healthcare'];

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.subcategory.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || business.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBusinessPress = (id: string) => {
    router.push(`/business/${id}`);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>Search Businesses</ThemedText>
        
        <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
          <IconSymbol name="magnifyingglass" size={20} color={colors.tabIconDefault} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search by name or category..."
            placeholderTextColor={colors.tabIconDefault}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && { backgroundColor: colors.tint },
                { borderColor: colors.tint }
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryChipText,
                { color: selectedCategory === category 
                  ? (colorScheme === 'dark' ? '#111827' : '#FFFFFF') 
                  : colors.text 
                }
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ThemedView>

      <ThemedView style={styles.resultsContainer}>
        <ThemedText style={styles.resultsCount}>
          {filteredBusinesses.length} businesses found
        </ThemedText>

        {filteredBusinesses.map((business) => (
          <TouchableOpacity
            key={business.id}
            style={[styles.businessCard, { backgroundColor: colors.card }]}
            onPress={() => handleBusinessPress(business.id)}
          >
            <View style={styles.businessHeader}>
              <View style={styles.businessInfo}>
                <Text style={[styles.businessName, { color: colors.text }]}>{business.name}</Text>
                <Text style={[styles.businessCategory, { color: colors.tabIconDefault }]}>
                  {business.subcategory} • {business.category}
                </Text>
              </View>
              <View style={styles.ratingContainer}>
                <IconSymbol name="star.fill" size={16} color="#FFB800" />
                <Text style={[styles.rating, { color: colors.text }]}>{business.rating}</Text>
              </View>
            </View>

            <View style={styles.businessDetails}>
              <View style={styles.detailRow}>
                <IconSymbol name="phone.fill" size={16} color={colors.tabIconDefault} />
                <Text style={[styles.detailText, { color: colors.text }]}>{business.phone}</Text>
              </View>
              <View style={styles.detailRow}>
                <IconSymbol name="location.fill" size={16} color={colors.tabIconDefault} />
                <Text style={[styles.detailText, { color: colors.text }]}>{business.address}</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.contactButton, { backgroundColor: colors.tint }]}
              onPress={() => handleBusinessPress(business.id)}
            >
              <Text style={[styles.contactButtonText, { color: colorScheme === 'dark' ? '#111827' : '#FFFFFF' }]}>Contact Now</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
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
  },
  title: {
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 8,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  categoriesScroll: {
    marginBottom: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  resultsContainer: {
    padding: 20,
    paddingTop: 0,
  },
  resultsCount: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 16,
  },
  businessCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  businessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  businessInfo: {
    flex: 1,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  businessCategory: {
    fontSize: 14,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
  },
  businessDetails: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
  },
  contactButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
