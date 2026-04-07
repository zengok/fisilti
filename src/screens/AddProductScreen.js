import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView, Alert,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { saveProduct } from '../utils/storage';
import { CATEGORIES, THEME, generateId } from '../utils/helpers';

export default function AddProductScreen({ navigation, route }) {
  const existing = route.params?.product;

  const [name, setName] = useState(existing?.name || '');
  const [brand, setBrand] = useState(existing?.brand || '');
  const [category, setCategory] = useState(existing?.category || CATEGORIES[0]);
  const [size, setSize] = useState(existing?.size || '');
  const [price, setPrice] = useState(existing?.price?.toString() || '');
  const [costPrice, setCostPrice] = useState(existing?.costPrice?.toString() || '');
  const [stock, setStock] = useState(existing?.stock?.toString() || '0');
  const [minStock, setMinStock] = useState(existing?.minStock?.toString() || '3');
  const [notes, setNotes] = useState(existing?.notes || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) { Alert.alert('Hata', 'Ürün adı zorunludur.'); return; }
    if (!price || isNaN(parseFloat(price)) || parseFloat(price) < 0) {
      Alert.alert('Hata', 'Geçerli bir satış fiyatı giriniz.'); return;
    }

    setSaving(true);
    const product = {
      id: existing?.id || generateId(),
      name: name.trim(),
      brand: brand.trim(),
      category,
      size: size.trim(),
      price: parseFloat(price),
      costPrice: costPrice ? parseFloat(costPrice) : 0,
      stock: parseInt(stock) || 0,
      minStock: parseInt(minStock) || 3,
      notes: notes.trim(),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await saveProduct(product);
    setSaving(false);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Section title="Ürün Bilgileri">
          <Field label="Ürün Adı *" required>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="ör. Chanel No.5 EDP"
              placeholderTextColor={THEME.textSecondary}
            />
          </Field>
          <Field label="Marka">
            <TextInput
              style={styles.input}
              value={brand}
              onChangeText={setBrand}
              placeholder="ör. Chanel"
              placeholderTextColor={THEME.textSecondary}
            />
          </Field>
          <Field label="Boyut / Hacim">
            <TextInput
              style={styles.input}
              value={size}
              onChangeText={setSize}
              placeholder="ör. 100ml, 50ml"
              placeholderTextColor={THEME.textSecondary}
            />
          </Field>
          <Field label="Kategori">
            <View style={styles.categoryGrid}>
              {CATEGORIES.map(c => (
                <TouchableOpacity
                  key={c}
                  style={[styles.categoryBtn, category === c && styles.categoryBtnActive]}
                  onPress={() => setCategory(c)}
                >
                  <Text style={[styles.categoryText, category === c && styles.categoryTextActive]}>
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Field>
        </Section>

        <Section title="Fiyat">
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Field label="Satış Fiyatı (₺) *">
                <TextInput
                  style={styles.input}
                  value={price}
                  onChangeText={setPrice}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                  placeholderTextColor={THEME.textSecondary}
                />
              </Field>
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Field label="Maliyet Fiyatı (₺)">
                <TextInput
                  style={styles.input}
                  value={costPrice}
                  onChangeText={setCostPrice}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                  placeholderTextColor={THEME.textSecondary}
                />
              </Field>
            </View>
          </View>
        </Section>

        <Section title="Stok">
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Field label="Mevcut Stok">
                <TextInput
                  style={styles.input}
                  value={stock}
                  onChangeText={setStock}
                  placeholder="0"
                  keyboardType="number-pad"
                  placeholderTextColor={THEME.textSecondary}
                />
              </Field>
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Field label="Min. Stok Uyarısı">
                <TextInput
                  style={styles.input}
                  value={minStock}
                  onChangeText={setMinStock}
                  placeholder="3"
                  keyboardType="number-pad"
                  placeholderTextColor={THEME.textSecondary}
                />
              </Field>
            </View>
          </View>
        </Section>

        <Section title="Notlar">
          <TextInput
            style={[styles.input, styles.textarea]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Bu ürün hakkında notlarınız..."
            multiline
            numberOfLines={3}
            placeholderTextColor={THEME.textSecondary}
          />
        </Section>

        <TouchableOpacity
          style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={saving}
        >
          <Ionicons name="checkmark-circle-outline" size={22} color="#fff" />
          <Text style={styles.saveBtnText}>
            {saving ? 'Kaydediliyor...' : existing ? 'Güncelle' : 'Ürün Ekle'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Field({ label, children }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.background },
  content: { padding: 16, paddingBottom: 40 },
  section: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: THEME.text, marginBottom: 12 },
  field: { marginBottom: 12 },
  fieldLabel: { fontSize: 13, color: THEME.textSecondary, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: THEME.text,
    backgroundColor: THEME.background,
  },
  textarea: { minHeight: 80, textAlignVertical: 'top' },
  row: { flexDirection: 'row' },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  categoryBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: THEME.border,
    backgroundColor: THEME.background,
  },
  categoryBtnActive: { backgroundColor: THEME.primary, borderColor: THEME.primary },
  categoryText: { fontSize: 13, color: THEME.textSecondary },
  categoryTextActive: { color: '#fff', fontWeight: '600' },
  saveBtn: {
    backgroundColor: THEME.primary,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
