import { ThemedText } from '@/components/themed-text';
import { IconSymbol, IconSymbolName } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Link } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const quickActions: { title: string; icon: IconSymbolName; href: any; color: string }[] = [
    { title: 'Register Business', icon: 'plus.circle.fill', href: '/register', color: '#4CAF50' },
    { title: 'Search Businesses', icon: 'magnifyingglass', href: '/explore', color: '#2196F3' },
    { title: 'My Profile', icon: 'person.fill', href: '/profile', color: '#FF9800' },
    { title: 'Settings', icon: 'gearshape.fill', href: '/settings', color: '#9C27B0' },
  ];

  const categories: { name: string; icon: IconSymbolName; count: number; color: string }[] = [
    { name: 'Plumber', icon: 'wrench.fill', count: 45, color: '#2196F3' },
    { name: 'Mechanic', icon: 'car.fill', count: 32, color: '#F44336' },
    { name: 'Advocate', icon: 'briefcase.fill', count: 28, color: '#9C27B0' },
    { name: 'Electrician', icon: 'bolt.fill', count: 38, color: '#FF9800' },
    { name: 'Carpenter', icon: 'hammer.fill', count: 25, color: '#795548' },
    { name: 'Doctor', icon: 'cross.case.fill', count: 52, color: '#4CAF50' },
  ];

  const stats: { label: string; value: string; icon: IconSymbolName; color: string }[] = [
    { label: 'Total Businesses', value: '220+', icon: 'briefcase.fill', color: '#2196F3' },
    { label: 'Categories', value: '12', icon: 'tag.fill', color: '#4CAF50' },
    { label: 'Active Users', value: '1.5K', icon: 'person.fill', color: '#FF9800' },
  ];

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Section */}
      <View style={[styles.hero, { backgroundColor: colors.card }]}>
        <View style={styles.heroContent}>
          <ThemedText type="title" style={styles.heroTitle}>AllRounder</ThemedText>
          <ThemedText style={styles.heroSubtitle}>Your Complete Business Directory</ThemedText>
          <ThemedText style={styles.heroDescription}>
            Connect with local businesses and services in your area
          </ThemedText>
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <View 
            key={index}
            style={[
              styles.statCard, 
              { backgroundColor: colors.card }
            ]}
          >
            <View style={[styles.statIconContainer, { backgroundColor: stat.color + '15' }]}>
              <IconSymbol name={stat.icon} size={24} color={stat.color} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Quick Actions Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Quick Actions</ThemedText>
          <ThemedText style={styles.sectionSubtitle}>Get started with these options</ThemedText>
        </View>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <Link key={index} href={action.href} asChild>
              <TouchableOpacity 
                style={[
                  styles.actionCard, 
                  { backgroundColor: colors.card }
                ]}
                activeOpacity={0.7}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: action.color, margin: 'auto' }]}>
                  <IconSymbol name={action.icon} size={28} color="#FFFFFF" />
                </View>
                <Text style={[styles.actionTitle, { color: colors.text }]}>{action.title}</Text>
              </TouchableOpacity>
            </Link>
          ))}
        </View>
      </View>

      {/* Popular Categories Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Popular Categories</ThemedText>
          <ThemedText style={styles.sectionSubtitle}>Browse businesses by category</ThemedText>
        </View>
        <View style={styles.categoriesGrid}>
          {categories.map((category, index) => (
            <Link key={index} href="/explore" asChild>
              <TouchableOpacity 
                style={[
                  styles.categoryCard, 
                  { backgroundColor: colors.card }
                ]}
                activeOpacity={0.7}
              >
                <View style={[styles.categoryIconContainer, { backgroundColor: category.color + '15' }]}>
                  <IconSymbol name={category.icon} size={28} color={category.color} />
                </View>
                <Text style={[styles.categoryName, { color: colors.text }]}>{category.name}</Text>
                <Text style={[styles.categoryCount, { color: colors.tabIconDefault }]}>
                  {category.count} businesses
                </Text>
              </TouchableOpacity>
            </Link>
          ))}
        </View>
      </View>

      {/* About Section */}
      <View style={[styles.aboutSection, { backgroundColor: colors.card }]}>
        <ThemedText type="subtitle" style={styles.aboutTitle}>About AllRounder</ThemedText>
        <ThemedText style={styles.aboutText}>
          AllRounder is your comprehensive business directory platform. Register your business, 
          create a detailed profile, and connect with customers. Search for local services by 
          category or business name and find exactly what you need.
        </ThemedText>
        <Link href="/register" asChild>
          <TouchableOpacity style={[styles.ctaButton, { backgroundColor: colors.tint }]}>
            <Text style={styles.ctaButtonText}>Register Your Business</Text>
            <IconSymbol name="chevron.right" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </Link>
      </View>

      {/* Footer Spacing */}
      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 50,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: -1,
  },
  heroSubtitle: {
    fontSize: 18,
    opacity: 0.8,
    marginBottom: 8,
    fontWeight: '600',
  },
  heroDescription: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
    maxWidth: 280,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: -30,
    marginBottom: 32,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    textAlign: 'center',
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    opacity: 0.6,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  actionCard: {
    width: (width - 60) / 2,
    margin: 10,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    flexDirection: "row",
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    textAlign: 'center',
    justifyContent: 'center',
  },
  actionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 20,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  categoryCard: {
    width: (width - 52) / 2,
    margin: 6,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    minHeight: 130,
    justifyContent: 'center',
  },
  categoryIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  aboutSection: {
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 20,
    marginBottom: 32,
  },
  aboutTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.7,
    marginBottom: 20,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    height: 20,
  },
});
