import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getDashboardStats } from '../utils/storage';
import { formatCurrency, THEME } from '../utils/helpers';

export default function DashboardScreen({ navigation }) {
  const [stats, setStats] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const data = await getDashboardStats();
    setStats(data);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[THEME.primary]} />}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fışıltı Parfüm</Text>
        <Text style={styles.headerSubtitle}>Stok & Satış Takip</Text>
      </View>

      {stats && (
        <>
          <View style={styles.row}>
            <StatCard
              icon="today-outline"
              label="Bugünkü Satış"
              value={formatCurrency(stats.todayRevenue)}
              sub={`${stats.todaySaleCount} işlem`}
              color={THEME.primary}
            />
            <StatCard
              icon="trending-up-outline"
              label="Toplam Ciro"
              value={formatCurrency(stats.totalRevenue)}
              sub="tüm zamanlar"
              color={THEME.success}
            />
          </View>

          <View style={styles.row}>
            <StatCard
              icon="cube-outline"
              label="Ürün Sayısı"
              value={stats.totalProducts.toString()}
              sub="aktif ürün"
              color="#2980B9"
            />
            <StatCard
              icon="alert-circle-outline"
              label="Düşük Stok"
              value={stats.lowStockCount.toString()}
              sub={`${stats.outOfStockCount} tükenmiş`}
              color={stats.lowStockCount > 0 ? THEME.danger : THEME.success}
            />
          </View>

          {stats.lowStockProducts.length > 0 && (
            <View style={styles.alertBox}>
              <View style={styles.alertHeader}>
                <Ionicons name="warning-outline" size={20} color={THEME.warning} />
                <Text style={styles.alertTitle}>Stok Uyarısı</Text>
              </View>
              {stats.lowStockProducts.map(p => (
                <View key={p.id} style={styles.alertRow}>
                  <Text style={styles.alertProduct}>{p.name}</Text>
                  <Text style={[styles.alertStock, p.stock === 0 && styles.alertStockZero]}>
                    {p.stock === 0 ? 'Tükendi!' : `${p.stock} adet kaldı`}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Hızlı İşlemler</Text>
            <View style={styles.row}>
              <QuickAction
                icon="add-circle-outline"
                label="Satış Ekle"
                color={THEME.primary}
                onPress={() => navigation.navigate('SalesTab', { screen: 'AddSale' })}
              />
              <QuickAction
                icon="cube-outline"
                label="Ürün Ekle"
                color="#2980B9"
                onPress={() => navigation.navigate('ProductsTab', { screen: 'AddProduct' })}
              />
              <QuickAction
                icon="list-outline"
                label="Satışlar"
                color={THEME.success}
                onPress={() => navigation.navigate('SalesTab', { screen: 'Sales' })}
              />
              <QuickAction
                icon="bar-chart-outline"
                label="Stoklar"
                color={THEME.secondary}
                onPress={() => navigation.navigate('StockTab')}
              />
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
}

function StatCard({ icon, label, value, sub, color }) {
  return (
    <View style={[styles.card, { flex: 1, marginHorizontal: 6 }]}>
      <Ionicons name={icon} size={28} color={color} />
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.cardSub}>{sub}</Text>
    </View>
  );
}

function QuickAction({ icon, label, color, onPress }) {
  return (
    <TouchableOpacity style={styles.quickBtn} onPress={onPress}>
      <View style={[styles.quickIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={28} color={color} />
      </View>
      <Text style={styles.quickLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.background },
  header: {
    backgroundColor: THEME.primary,
    paddingTop: 16,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#E0C8F8', fontSize: 14, marginTop: 2 },
  row: { flexDirection: 'row', marginHorizontal: 10, marginTop: 16 },
  card: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  cardValue: { fontSize: 20, fontWeight: 'bold', color: THEME.text, marginTop: 8 },
  cardLabel: { fontSize: 13, color: THEME.textSecondary, marginTop: 2 },
  cardSub: { fontSize: 11, color: THEME.textSecondary, marginTop: 2 },
  alertBox: {
    backgroundColor: '#FFF8E8',
    borderRadius: 16,
    margin: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: THEME.warning,
  },
  alertHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  alertTitle: { fontSize: 15, fontWeight: 'bold', color: THEME.text, marginLeft: 8 },
  alertRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  alertProduct: { fontSize: 14, color: THEME.text },
  alertStock: { fontSize: 14, color: THEME.warning, fontWeight: '600' },
  alertStockZero: { color: THEME.danger },
  quickActions: { margin: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: THEME.text, marginBottom: 12 },
  quickBtn: { flex: 1, alignItems: 'center' },
  quickIcon: { width: 60, height: 60, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 12, color: THEME.text, marginTop: 6, textAlign: 'center' },
});
