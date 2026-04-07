import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, TextInput, Alert, Modal,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getProducts, updateProductStock } from '../utils/storage';
import { formatCurrency, THEME } from '../utils/helpers';

export default function StockScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [adjustModal, setAdjustModal] = useState(null);
  const [adjustAmount, setAdjustAmount] = useState('');
  const [adjustType, setAdjustType] = useState('add');

  const load = useCallback(async () => {
    const data = await getProducts();
    setProducts(data);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const filtered = products
    .filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.brand || '').toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => a.stock - b.stock); // düşük stok önce

  const handleAdjust = async () => {
    const amount = parseInt(adjustAmount);
    if (!amount || amount <= 0) { Alert.alert('Hata', 'Geçerli bir miktar giriniz.'); return; }
    const delta = adjustType === 'add' ? amount : -amount;
    if (adjustType === 'remove' && amount > adjustModal.stock) {
      Alert.alert('Hata', `Stoktan fazla çıkaramazsınız. Mevcut: ${adjustModal.stock}`);
      return;
    }
    await updateProductStock(adjustModal.id, delta);
    setAdjustModal(null);
    setAdjustAmount('');
    load();
  };

  const stockStatus = (p) => {
    if (p.stock === 0) return { color: THEME.danger, label: 'Tükendi', icon: 'close-circle' };
    if (p.stock <= p.minStock) return { color: THEME.warning, label: 'Az', icon: 'warning' };
    return { color: THEME.success, label: 'Normal', icon: 'checkmark-circle' };
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color={THEME.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Ürün ara..."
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

      <View style={styles.legend}>
        <LegendItem color={THEME.danger} label="Tükendi" />
        <LegendItem color={THEME.warning} label="Az stok" />
        <LegendItem color={THEME.success} label="Normal" />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="cube-outline" size={60} color={THEME.border} />
            <Text style={styles.emptyText}>Ürün bulunamadı</Text>
          </View>
        }
        renderItem={({ item }) => {
          const status = stockStatus(item);
          return (
            <View style={styles.card}>
              <View style={styles.cardLeft}>
                <Ionicons name={status.icon} size={24} color={status.color} />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.productName}>{item.name}</Text>
                {item.brand ? <Text style={styles.productBrand}>{item.brand}</Text> : null}
                <Text style={styles.productPrice}>{formatCurrency(item.price)}</Text>
              </View>
              <View style={styles.cardRight}>
                <Text style={[styles.stockNumber, { color: status.color }]}>{item.stock}</Text>
                <Text style={styles.stockUnit}>adet</Text>
                <TouchableOpacity
                  style={styles.adjustBtn}
                  onPress={() => { setAdjustModal(item); setAdjustAmount(''); setAdjustType('add'); }}
                >
                  <Ionicons name="swap-vertical-outline" size={18} color={THEME.primary} />
                  <Text style={styles.adjustBtnText}>Ayarla</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      {/* Stok Ayarlama Modal */}
      <Modal visible={!!adjustModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Stok Ayarla</Text>
            {adjustModal && (
              <Text style={styles.modalProduct}>
                {adjustModal.name} · Mevcut: <Text style={{ fontWeight: 'bold' }}>{adjustModal.stock} adet</Text>
              </Text>
            )}
            <View style={styles.typeRow}>
              <TouchableOpacity
                style={[styles.typeBtn, adjustType === 'add' && styles.typeBtnAdd]}
                onPress={() => setAdjustType('add')}
              >
                <Ionicons name="add-circle-outline" size={18} color={adjustType === 'add' ? '#fff' : THEME.success} />
                <Text style={[styles.typeBtnText, adjustType === 'add' && { color: '#fff' }]}>Stok Ekle</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.typeBtn, adjustType === 'remove' && styles.typeBtnRemove]}
                onPress={() => setAdjustType('remove')}
              >
                <Ionicons name="remove-circle-outline" size={18} color={adjustType === 'remove' ? '#fff' : THEME.danger} />
                <Text style={[styles.typeBtnText, adjustType === 'remove' && { color: '#fff' }]}>Stok Çıkar</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.modalInput}
              value={adjustAmount}
              onChangeText={setAdjustAmount}
              placeholder="Miktar giriniz"
              keyboardType="number-pad"
              placeholderTextColor={THEME.textSecondary}
              autoFocus
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setAdjustModal(null)}
              >
                <Text style={styles.modalCancelText}>İptal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalConfirm, adjustType === 'remove' && { backgroundColor: THEME.danger }]}
                onPress={handleAdjust}
              >
                <Text style={styles.modalConfirmText}>Uygula</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function LegendItem({ color, label }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
      <Text style={{ fontSize: 12, color: THEME.textSecondary }}>{label}</Text>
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
  legend: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  list: { padding: 12, paddingBottom: 40 },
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
  cardBody: { flex: 1 },
  productName: { fontSize: 15, fontWeight: 'bold', color: THEME.text },
  productBrand: { fontSize: 13, color: THEME.textSecondary },
  productPrice: { fontSize: 13, color: THEME.success, marginTop: 2 },
  cardRight: { alignItems: 'center', minWidth: 70 },
  stockNumber: { fontSize: 28, fontWeight: 'bold' },
  stockUnit: { fontSize: 12, color: THEME.textSecondary },
  adjustBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.primary,
  },
  adjustBtnText: { fontSize: 11, color: THEME.primary, fontWeight: '600' },
  empty: { alignItems: 'center', marginTop: 60, gap: 12 },
  emptyText: { fontSize: 16, color: THEME.textSecondary },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalBox: {
    backgroundColor: THEME.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: THEME.text, marginBottom: 8 },
  modalProduct: { fontSize: 14, color: THEME.textSecondary, marginBottom: 16 },
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  typeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  typeBtnAdd: { backgroundColor: THEME.success, borderColor: THEME.success },
  typeBtnRemove: { backgroundColor: THEME.danger, borderColor: THEME.danger },
  typeBtnText: { fontSize: 14, fontWeight: '600', color: THEME.text },
  modalInput: {
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 18,
    color: THEME.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  modalActions: { flexDirection: 'row', gap: 12 },
  modalCancel: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.border,
    alignItems: 'center',
  },
  modalCancelText: { fontSize: 15, color: THEME.textSecondary, fontWeight: '600' },
  modalConfirm: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: THEME.primary,
    alignItems: 'center',
  },
  modalConfirmText: { fontSize: 15, color: '#fff', fontWeight: 'bold' },
});
