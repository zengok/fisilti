import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, TextInput, Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getProducts, deleteProduct } from '../utils/storage';
import { formatCurrency, THEME } from '../utils/helpers';

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    const data = await getProducts();
    setProducts(data);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.brand || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (product) => {
    Alert.alert(
      'Ürün Sil',
      `"${product.name}" ürününü silmek istediğinize emin misiniz?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil', style: 'destructive',
          onPress: async () => {
            await deleteProduct(product.id);
            load();
          },
        },
      ]
    );
  };

  const stockColor = (p) => {
    if (p.stock === 0) return THEME.danger;
    if (p.stock <= p.minStock) return THEME.warning;
    return THEME.success;
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color={THEME.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Ürün veya marka ara..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor={THEME.textSecondary}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={20} color={THEME.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="cube-outline" size={60} color={THEME.border} />
            <Text style={styles.emptyText}>
              {search ? 'Ürün bulunamadı' : 'Henüz ürün eklenmemiş'}
            </Text>
            {!search && (
              <TouchableOpacity
                style={styles.emptyBtn}
                onPress={() => navigation.navigate('AddProduct')}
              >
                <Text style={styles.emptyBtnText}>İlk Ürünü Ekle</Text>
              </TouchableOpacity>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <View style={[styles.stockBadge, { backgroundColor: stockColor(item) + '20' }]}>
                <Text style={[styles.stockNum, { color: stockColor(item) }]}>{item.stock}</Text>
                <Text style={[styles.stockLabel, { color: stockColor(item) }]}>adet</Text>
              </View>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.productName}>{item.name}</Text>
              {item.brand ? <Text style={styles.productBrand}>{item.brand}</Text> : null}
              <View style={styles.cardRow}>
                <Text style={styles.productCategory}>{item.category}</Text>
                {item.size ? <Text style={styles.productSize}>{item.size}</Text> : null}
              </View>
              <Text style={styles.productPrice}>{formatCurrency(item.price)}</Text>
              {item.stock <= item.minStock && item.stock > 0 && (
                <Text style={styles.lowStockWarn}>⚠ Stok azalıyor (min: {item.minStock})</Text>
              )}
              {item.stock === 0 && (
                <Text style={styles.outStockWarn}>✗ Stok tükendi!</Text>
              )}
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => navigation.navigate('AddProduct', { product: item })}
              >
                <Ionicons name="create-outline" size={20} color={THEME.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => handleDelete(item)}
              >
                <Ionicons name="trash-outline" size={20} color={THEME.danger} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddProduct')}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.background },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.card,
    margin: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, color: THEME.text },
  list: { padding: 12, paddingBottom: 100 },
  card: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    marginBottom: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardLeft: { marginRight: 12 },
  stockBadge: { borderRadius: 12, padding: 8, alignItems: 'center', minWidth: 52 },
  stockNum: { fontSize: 22, fontWeight: 'bold' },
  stockLabel: { fontSize: 11 },
  cardBody: { flex: 1 },
  productName: { fontSize: 16, fontWeight: 'bold', color: THEME.text },
  productBrand: { fontSize: 13, color: THEME.textSecondary },
  cardRow: { flexDirection: 'row', gap: 8, marginTop: 2 },
  productCategory: {
    fontSize: 11,
    color: THEME.primary,
    backgroundColor: THEME.primary + '15',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  productSize: { fontSize: 11, color: THEME.textSecondary },
  productPrice: { fontSize: 15, fontWeight: '600', color: THEME.success, marginTop: 4 },
  lowStockWarn: { fontSize: 12, color: THEME.warning, marginTop: 2 },
  outStockWarn: { fontSize: 12, color: THEME.danger, fontWeight: 'bold', marginTop: 2 },
  cardActions: { gap: 8 },
  actionBtn: { padding: 6 },
  empty: { alignItems: 'center', marginTop: 60, gap: 12 },
  emptyText: { fontSize: 16, color: THEME.textSecondary },
  emptyBtn: { backgroundColor: THEME.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  emptyBtnText: { color: '#fff', fontWeight: 'bold' },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: THEME.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: THEME.primary,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
});
