import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView, Alert,
  KeyboardAvoidingView, Platform, FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getProducts, addSale } from '../utils/storage';
import { formatCurrency, THEME, generateId } from '../utils/helpers';

export default function AddSaleScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState('1');
  const [unitPrice, setUnitPrice] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [showProductList, setShowProductList] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    (p.brand || '').toLowerCase().includes(productSearch.toLowerCase())
  );

  const total = parseFloat(unitPrice || 0) * parseInt(quantity || 0);

  const selectProduct = (p) => {
    setSelectedProduct(p);
    setUnitPrice(p.price.toString());
    setProductSearch(p.name);
    setShowProductList(false);
  };

  const handleSave = async () => {
    if (!selectedProduct) { Alert.alert('Hata', 'Lütfen bir ürün seçiniz.'); return; }
    if (!quantity || parseInt(quantity) <= 0) { Alert.alert('Hata', 'Geçerli bir adet giriniz.'); return; }
    if (!unitPrice || parseFloat(unitPrice) <= 0) { Alert.alert('Hata', 'Geçerli bir fiyat giriniz.'); return; }
    if (parseInt(quantity) > selectedProduct.stock) {
      Alert.alert('Hata', `Stok yetersiz! Mevcut stok: ${selectedProduct.stock} adet`);
      return;
    }

    setSaving(true);
    const sale = {
      id: generateId(),
      productId: selectedProduct.id,
      productName: selectedProduct.name + (selectedProduct.brand ? ` - ${selectedProduct.brand}` : ''),
      quantity: parseInt(quantity),
      unitPrice: parseFloat(unitPrice),
      total,
      customerName: customerName.trim(),
      notes: notes.trim(),
      date: new Date().toISOString(),
    };

    await addSale(sale);
    setSaving(false);
    Alert.alert(
      'Satış Kaydedildi',
      `${sale.productName}\n${sale.quantity} adet × ${formatCurrency(sale.unitPrice)}\nToplam: ${formatCurrency(sale.total)}`,
      [{ text: 'Tamam', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >

        {/* Ürün Seçimi */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ürün Seç</Text>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color={THEME.textSecondary} />
            <TextInput
              style={styles.searchInput}
              value={productSearch}
              onChangeText={t => { setProductSearch(t); setShowProductList(true); setSelectedProduct(null); }}
              placeholder="Ürün adı veya marka ara..."
              placeholderTextColor={THEME.textSecondary}
              onFocus={() => setShowProductList(true)}
            />
            {productSearch.length > 0 && (
              <TouchableOpacity onPress={() => { setProductSearch(''); setSelectedProduct(null); setShowProductList(false); }}>
                <Ionicons name="close-circle" size={20} color={THEME.textSecondary} />
              </TouchableOpacity>
            )}
          </View>

          {showProductList && productSearch.length > 0 && (
            <View style={styles.dropdown}>
              {filteredProducts.length === 0 ? (
                <Text style={styles.dropdownEmpty}>Ürün bulunamadı</Text>
              ) : (
                filteredProducts.slice(0, 6).map(p => (
                  <TouchableOpacity
                    key={p.id}
                    style={styles.dropdownItem}
                    onPress={() => selectProduct(p)}
                  >
                    <View style={styles.dropdownItemLeft}>
                      <Text style={styles.dropdownName}>{p.name}</Text>
                      {p.brand ? <Text style={styles.dropdownBrand}>{p.brand}</Text> : null}
                    </View>
                    <View style={styles.dropdownRight}>
                      <Text style={styles.dropdownPrice}>{formatCurrency(p.price)}</Text>
                      <Text style={[styles.dropdownStock, p.stock === 0 && { color: THEME.danger }]}>
                        {p.stock === 0 ? 'Tükendi' : `${p.stock} adet`}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </View>
          )}

          {selectedProduct && (
            <View style={styles.selectedProduct}>
              <Ionicons name="checkmark-circle" size={20} color={THEME.success} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.selectedName}>{selectedProduct.name}</Text>
                {selectedProduct.brand ? <Text style={styles.selectedBrand}>{selectedProduct.brand}</Text> : null}
                <Text style={styles.selectedStock}>
                  Stok: <Text style={{ fontWeight: 'bold', color: selectedProduct.stock > 0 ? THEME.success : THEME.danger }}>
                    {selectedProduct.stock} adet
                  </Text>
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Miktar ve Fiyat */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Miktar ve Fiyat</Text>
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.fieldLabel}>Adet</Text>
              <View style={styles.quantityRow}>
                <TouchableOpacity
                  style={styles.qBtn}
                  onPress={() => setQuantity(q => Math.max(1, parseInt(q || 1) - 1).toString())}
                >
                  <Ionicons name="remove" size={20} color={THEME.primary} />
                </TouchableOpacity>
                <TextInput
                  style={styles.quantityInput}
                  value={quantity}
                  onChangeText={setQuantity}
                  keyboardType="number-pad"
                  textAlign="center"
                />
                <TouchableOpacity
                  style={styles.qBtn}
                  onPress={() => setQuantity(q => (parseInt(q || 0) + 1).toString())}
                >
                  <Ionicons name="add" size={20} color={THEME.primary} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={{ flex: 2, marginLeft: 8 }}>
              <Text style={styles.fieldLabel}>Birim Fiyat (₺)</Text>
              <TextInput
                style={styles.input}
                value={unitPrice}
                onChangeText={setUnitPrice}
                placeholder="0.00"
                keyboardType="decimal-pad"
                placeholderTextColor={THEME.textSecondary}
              />
            </View>
          </View>

          {total > 0 && (
            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Toplam Tutar</Text>
              <Text style={styles.totalAmount}>{formatCurrency(total)}</Text>
            </View>
          )}
        </View>

        {/* Müşteri Bilgisi */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Müşteri (İsteğe Bağlı)</Text>
          <TextInput
            style={styles.input}
            value={customerName}
            onChangeText={setCustomerName}
            placeholder="Müşteri adı..."
            placeholderTextColor={THEME.textSecondary}
          />
          <TextInput
            style={[styles.input, styles.textarea, { marginTop: 10 }]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Not ekle..."
            multiline
            numberOfLines={2}
            placeholderTextColor={THEME.textSecondary}
          />
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={saving}
        >
          <Ionicons name="bag-check-outline" size={22} color="#fff" />
          <Text style={styles.saveBtnText}>
            {saving ? 'Kaydediliyor...' : 'Satışı Kaydet'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: THEME.background,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, color: THEME.text },
  dropdown: {
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 10,
    marginTop: 6,
    overflow: 'hidden',
    backgroundColor: THEME.card,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  dropdownItemLeft: { flex: 1 },
  dropdownName: { fontSize: 14, fontWeight: '600', color: THEME.text },
  dropdownBrand: { fontSize: 12, color: THEME.textSecondary },
  dropdownRight: { alignItems: 'flex-end' },
  dropdownPrice: { fontSize: 14, fontWeight: 'bold', color: THEME.success },
  dropdownStock: { fontSize: 12, color: THEME.textSecondary },
  dropdownEmpty: { padding: 12, color: THEME.textSecondary, textAlign: 'center' },
  selectedProduct: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    padding: 12,
    backgroundColor: THEME.success + '10',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: THEME.success + '40',
  },
  selectedName: { fontSize: 14, fontWeight: 'bold', color: THEME.text },
  selectedBrand: { fontSize: 12, color: THEME.textSecondary },
  selectedStock: { fontSize: 12, color: THEME.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  fieldLabel: { fontSize: 13, color: THEME.textSecondary, marginBottom: 6 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: THEME.border, borderRadius: 10, overflow: 'hidden' },
  qBtn: { padding: 10, backgroundColor: THEME.background },
  quantityInput: { flex: 1, fontSize: 18, fontWeight: 'bold', color: THEME.text, padding: 8 },
  input: {
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: THEME.text,
    backgroundColor: THEME.background,
  },
  textarea: { minHeight: 60, textAlignVertical: 'top' },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    padding: 14,
    backgroundColor: THEME.primary + '10',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.primary + '30',
  },
  totalLabel: { fontSize: 15, color: THEME.text, fontWeight: '600' },
  totalAmount: { fontSize: 22, fontWeight: 'bold', color: THEME.primary },
  saveBtn: {
    backgroundColor: THEME.primary,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
