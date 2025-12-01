import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol, IconSymbolName } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Category {
  id: string;
  name: string;
  icon: IconSymbolName;
  subcategories: string[];
  color: string;
}

export default function CategoriesScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Home Services',
      icon: 'house.fill',
      color: '#2196F3',
      subcategories: ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner'],
    },
    {
      id: '2',
      name: 'Automotive',
      icon: 'car.fill',
      color: '#F44336',
      subcategories: ['Mechanic', 'Car Wash', 'Tyre Shop', 'Auto Parts'],
    },
    {
      id: '3',
      name: 'Professional Services',
      icon: 'briefcase.fill',
      color: '#9C27B0',
      subcategories: ['Advocate', 'Accountant', 'Consultant', 'Legal Advisor'],
    },
    {
      id: '4',
      name: 'Healthcare',
      icon: 'cross.case.fill',
      color: '#4CAF50',
      subcategories: ['Doctor', 'Dentist', 'Physiotherapist', 'Nurse'],
    },
    {
      id: '5',
      name: 'Education',
      icon: 'briefcase.fill',
      color: '#FF9800',
      subcategories: ['Tutor', 'Music Teacher', 'Coaching Center', 'Language Teacher'],
    },
    {
      id: '6',
      name: 'Beauty & Wellness',
      icon: 'star.fill',
      color: '#E91E63',
      subcategories: ['Salon', 'Spa', 'Gym', 'Yoga Center'],
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    icon: IconSymbolName;
    color: string;
    subcategories: string;
  }>({
    name: '',
    icon: 'briefcase.fill',
    color: '#2196F3',
    subcategories: '',
  });

  const availableIcons: IconSymbolName[] = [
    'house.fill', 'car.fill', 'briefcase.fill', 'cross.case.fill', 
    'star.fill', 'wrench.fill', 'bolt.fill', 'hammer.fill',
    'phone.fill', 'envelope.fill', 'tag.fill', 'bell.fill'
  ];

  const availableColors = [
    '#2196F3', '#F44336', '#4CAF50', '#FF9800', '#9C27B0', 
    '#E91E63', '#00BCD4', '#795548', '#607D8B'
  ];

  const handleAddCategory = () => {
    setEditMode(false);
    setSelectedCategory(null);
    setFormData({
      name: '',
      icon: 'briefcase.fill',
      color: '#2196F3',
      subcategories: '',
    });
    setModalVisible(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditMode(true);
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      icon: category.icon,
      color: category.color,
      subcategories: category.subcategories.join(', '),
    });
    setModalVisible(true);
  };

  const handleDeleteCategory = (categoryId: string) => {
    Alert.alert(
      'Delete Category',
      'Are you sure you want to delete this category? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setCategories(categories.filter(cat => cat.id !== categoryId));
            Alert.alert('Success', 'Category deleted successfully');
          },
        },
      ]
    );
  };

  const handleSaveCategory = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter a category name');
      return;
    }

    const subcategoriesArray = formData.subcategories
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (editMode && selectedCategory) {
      // Update existing category
      setCategories(categories.map(cat =>
        cat.id === selectedCategory.id
          ? {
              ...cat,
              name: formData.name,
              icon: formData.icon,
              color: formData.color,
              subcategories: subcategoriesArray,
            }
          : cat
      ));
      Alert.alert('Success', 'Category updated successfully');
    } else {
      // Add new category
      const newCategory: Category = {
        id: Date.now().toString(),
        name: formData.name,
        icon: formData.icon,
        color: formData.color,
        subcategories: subcategoriesArray,
      };
      setCategories([...categories, newCategory]);
      Alert.alert('Success', 'Category added successfully');
    }

    setModalVisible(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <ThemedText type="title" style={styles.title}>Categories</ThemedText>
              <ThemedText style={styles.subtitle}>Manage business categories</ThemedText>
            </View>
            <TouchableOpacity
              style={[styles.addButton, { backgroundColor: colors.tint }]}
              onPress={handleAddCategory}
            >
              <IconSymbol name="plus.circle.fill" size={24} color={colorScheme === 'dark' ? '#111827' : '#FFFFFF'} />
            </TouchableOpacity>
          </View>
        </ThemedView>

        <ThemedView style={styles.content}>
          <ThemedText style={styles.categoryCount}>
            {categories.length} {categories.length === 1 ? 'Category' : 'Categories'}
          </ThemedText>

          {categories.map((category) => (
            <View
              key={category.id}
              style={[styles.categoryCard, { backgroundColor: colors.card }]}
            >
              <View style={styles.categoryHeader}>
                <View style={styles.categoryInfo}>
                  <View style={[styles.categoryIconContainer, { backgroundColor: category.color + '20' }]}>
                    <IconSymbol name={category.icon} size={28} color={category.color} />
                  </View>
                  <View style={styles.categoryDetails}>
                    <Text style={[styles.categoryName, { color: colors.text }]}>{category.name}</Text>
                    <Text style={[styles.subcategoryCount, { color: colors.tabIconDefault }]}>
                      {category.subcategories.length} subcategories
                    </Text>
                  </View>
                </View>
                <View style={styles.categoryActions}>
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: colors.background }]}
                    onPress={() => handleEditCategory(category)}
                  >
                    <IconSymbol name="pencil" size={18} color={colors.tint} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: colors.background }]}
                    onPress={() => handleDeleteCategory(category.id)}
                  >
                    <IconSymbol name="trash.fill" size={18} color="#F44336" />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.subcategoriesContainer}>
                <Text style={[styles.subcategoriesLabel, { color: colors.tabIconDefault }]}>
                  Subcategories:
                </Text>
                <View style={styles.subcategoriesChips}>
                  {category.subcategories.map((sub, index) => (
                    <View
                      key={index}
                      style={[styles.subcategoryChip, { backgroundColor: category.color + '15', borderColor: category.color + '30' }]}
                    >
                      <Text style={[styles.subcategoryText, { color: category.color }]}>{sub}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </ThemedView>
      </ScrollView>

      {/* Add/Edit Category Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <ThemedText type="subtitle" style={styles.modalTitle}>
                {editMode ? 'Edit Category' : 'Add New Category'}
              </ThemedText>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <IconSymbol name="xmark" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Category Name *</ThemedText>
                  <TextInput
                  style={[styles.input, { backgroundColor: colors.background, color: colors.text }]}
                  placeholder="Enter category name"
                  placeholderTextColor={colors.tabIconDefault}
                  value={formData.name}
                  onChangeText={(text) => setFormData({ ...formData, name: text })}
                />
              </View>

              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Icon</ThemedText>
                <View style={styles.iconGrid}>
                  {availableIcons.map((icon) => (
                    <TouchableOpacity
                      key={icon}
                      style={[
                        styles.iconOption,
                        { backgroundColor: colors.background },
                        formData.icon === icon && { backgroundColor: colors.tint + '20', borderColor: colors.tint, borderWidth: 2 }
                      ]}
                      onPress={() => setFormData({ ...formData, icon })}
                    >
                      <IconSymbol name={icon} size={24} color={formData.icon === icon ? colors.tint : colors.text} />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Color</ThemedText>
                <View style={styles.colorGrid}>
                  {availableColors.map((color) => (
                    <TouchableOpacity
                      key={color}
                      style={[
                        styles.colorOption,
                        { backgroundColor: color },
                        formData.color === color && styles.colorOptionSelected
                      ]}
                      onPress={() => setFormData({ ...formData, color })}
                    >
                      {formData.color === color && (
                        <IconSymbol name="star.fill" size={16} color="#FFFFFF" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Subcategories</ThemedText>
                <ThemedText style={styles.hint}>Enter subcategories separated by commas</ThemedText>
                <TextInput
                  style={[styles.input, styles.textArea, { backgroundColor: colors.background, color: colors.text }]}
                  placeholder="e.g., Plumber, Electrician, Carpenter"
                  placeholderTextColor={colors.tabIconDefault}
                  value={formData.subcategories}
                  onChangeText={(text) => setFormData({ ...formData, subcategories: text })}
                  multiline
                  numberOfLines={4}
                />
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton, { backgroundColor: colors.background }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={[styles.cancelButtonText, { color: colors.text }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton, { backgroundColor: colors.tint }]}
                onPress={handleSaveCategory}
              >
                <Text style={[styles.saveButtonText, { color: colorScheme === 'dark' ? '#111827' : '#FFFFFF' }]}>{editMode ? 'Update' : 'Add'} Category</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  content: {
    padding: 20,
    paddingTop: 0,
  },
  categoryCount: {
    fontSize: 14,
    opacity: 0.6,
    marginBottom: 16,
  },
  categoryCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryDetails: {
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subcategoryCount: {
    fontSize: 13,
  },
  categoryActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subcategoriesContainer: {
    marginTop: 8,
  },
  subcategoriesLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  subcategoriesChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  subcategoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  subcategoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  modalTitle: {
    fontSize: 20,
  },
  modalBody: {
    padding: 20,
    maxHeight: 500,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  hint: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 8,
  },
  input: {
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  iconOption: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorOptionSelected: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  modalButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
  },
  saveButton: {
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
