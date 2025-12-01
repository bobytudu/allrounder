import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { businesses } from '@/constants/data';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Dimensions, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function BusinessDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const business = businesses.find(b => b.id === id);

  if (!business) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Business not found</ThemedText>
      </ThemedView>
    );
  }

  const handleCall = () => {
    Linking.openURL(`tel:${business.phone}`);
  };

  return (
    <>
      <Stack.Screen options={{ title: business.name, headerBackTitle: 'Back' }} />
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Image Carousel (Simplified as single image for now) */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: business.images[0] }} style={styles.image} />
          <View style={styles.ratingBadge}>
            <IconSymbol name="star.fill" size={16} color="#FFB800" />
            <Text style={styles.ratingText}>{business.rating}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <ThemedText type="title" style={styles.name}>{business.name}</ThemedText>
            <Text style={[styles.category, { color: colors.tabIconDefault }]}>
              {business.subcategory} • {business.category}
            </Text>
          </View>

          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>About</ThemedText>
            <Text style={[styles.description, { color: colors.text }]}>{business.description}</Text>
          </View>

          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Contact Info</ThemedText>
            
            <View style={styles.infoRow}>
              <IconSymbol name="phone.fill" size={20} color={colors.tint} />
              <Text style={[styles.infoText, { color: colors.text }]}>{business.phone}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <IconSymbol name="envelope.fill" size={20} color={colors.tint} />
              <Text style={[styles.infoText, { color: colors.text }]}>{business.email}</Text>
            </View>

            <View style={styles.infoRow}>
              <IconSymbol name="globe" size={20} color={colors.tint} />
              <Text style={[styles.infoText, { color: colors.text }]}>{business.website}</Text>
            </View>

            <View style={styles.infoRow}>
              <IconSymbol name="clock.fill" size={20} color={colors.tint} />
              <Text style={[styles.infoText, { color: colors.text }]}>{business.hours}</Text>
            </View>

            <View style={styles.infoRow}>
              <IconSymbol name="location.fill" size={20} color={colors.tint} />
              <Text style={[styles.infoText, { color: colors.text }]}>{business.address}</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.callButton, { backgroundColor: colors.tint }]}
            onPress={handleCall}
          >
            <IconSymbol name="phone.fill" size={24} color={colorScheme === 'dark' ? '#111827' : '#FFFFFF'} />
            <Text style={[styles.callButtonText, { color: colorScheme === 'dark' ? '#111827' : '#FFFFFF' }]}>Call Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: 250,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  ratingBadge: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  ratingText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  category: {
    fontSize: 16,
  },
  section: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    opacity: 0.8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  infoText: {
    fontSize: 15,
    flex: 1,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 8,
    marginTop: 8,
  },
  callButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
