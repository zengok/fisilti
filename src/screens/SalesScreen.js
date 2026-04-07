import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getSales, deleteSale } from '../utils/storage';
import { formatCurrency, formatDate, THEME } from '../utils/helpers';

const FILTERS = ['Tümü', 'Bugün', 'Bu Hafta', 'Bu Ay'];

export default function SalesScreen({ navigation }) {
  const [sales, setSales] = useState([]);
  const [filter, setFilter] = useState('Tümü');

  const load = useCallback(async () => {
    const data = await getSales();
    setSales(data);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const filtered = sales.filter(s => {
    const date = new Date(s.date);
    const now = new Date();
    if (filter === 'Bugün') {
      return date.toDateString() === now.toDateString();
    }
    if (filter === 'Bu Hafta') {
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - now.getDay() + 1);
      startOfWeek.setHours(0, 0, 0, 0);
      return date >= startOfWeek;
    }
    if (filter === 'Bu Ay') {
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }
    return true;
  });

  const totalRevenue = filtered.reduce((s, sale) => s + sale.total, 0);

  const handleDelete = (sale) => {
    Alert.alert(
      'Satışı Sil',
      `"${sale.productName}" satışını silmek istediğinize emin misiniz? Stok iade edilecektir.`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil', style: 'destructive',
          onPress: async () => {
            await deleteSale(sale.id);
            load();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>{filtered.length} satış</Text>
        <Text style={styles.summaryRevenue}>{formatCurrency(totalRevenue)}</Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="receipt-outline" size={60} color={THEME.border} />
            <Text style={styles.emptyText}>Satış kaydı bulunamadı</Text>
            <TouchableOpacity
              style={styles.emptyBtn}
              onPress={() => navigation.navigate('AddSale')}
            >
              <Text style={styles.emptyBtnText}>Satış Ekle</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.cardIcon}>
                <Ionicons name="bag-outline" size={24} color={THEME.primary} />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.productName}>{item.productName}</Text>
                <Text style={styles.saleDetail}>
                  {item.quantity} adet × {formatCurrency(item.unitPrice)}
                </Text>
                <Text style={styles.saleDate}>{formatDate(item.date)}</Text>
                {item.customerName ? (
                  <Text style={styles.customerName}>
                    <Ionicons name="person-outline" size={12} /> {item.customerName}
                  </Text>
                ) : null}
                {item.notes ? <Text style={styles.saleNotes}>{item.notes}</Text> : null}
              </View>
              <View style={styles.cardRight}>
                <Text style={styles.saleTotal}>{formatCurrency(item.total)}</Text>
                <TouchableOpacity onPress={() => handleDelete(item)} style={styles.deleteBtn}>
                  <Ionicons name="trash-outline" size={18} color={THEME.danger} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddSale')}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.background },
  filterRow: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: THEME.border,
    backgroundColor: THEME.card,
    alignItems: 'center',
  },
  filterBtnActive: { backgroundColor: THEME.primary, borderColor: THEME.primary },
  filterText: { fontSize: 12, color: THEME.textSecondary, fontWeight: '500' },
  filterTextActive: { color: '#fff', fontWeight: 'bold' },
  summaryBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: THEME.card,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  summaryText: { fontSize: 14, color: THEME.textSecondary },
  summaryRevenue: { fontSize: 17, fontWeight: 'bold', color: THEME.success },
  list: { padding: 12, paddingBottom: 100 },
  card: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    marginBottom: 10,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start' },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: THEME.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardBody: { flex: 1 },
  productName: { fontSize: 15, fontWeight: 'bold', color: THEME.text },
  saleDetail: { fontSize: 13, color: THEME.textSecondary, marginTop: 2 },
  saleDate: { fontSize: 12, color: THEME.textSecondary, marginTop: 2 },
  customerName: { fontSize: 12, color: THEME.primary, marginTop: 2 },
  saleNotes: { fontSize: 12, color: THEME.textSecondary, fontStyle: 'italic', marginTop: 2 },
  cardRight: { alignItems: 'flex-end', gap: 8 },
  saleTotal: { fontSize: 16, fontWeight: 'bold', color: THEME.success },
  deleteBtn: { padding: 4 },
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
