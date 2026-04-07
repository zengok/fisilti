import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getSales, getProducts } from '../utils/storage';
import { formatCurrency, formatDateShort, THEME } from '../utils/helpers';

export default function ReportsScreen() {
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const [sales, products] = await Promise.all([getSales(), getProducts()]);
    setData(computeStats(sales, products));
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  if (!data) return null;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[THEME.primary]} />}
    >
      <View style={styles.periodRow}>
        <PeriodCard label="Bugün" revenue={data.today.revenue} count={data.today.count} />
        <PeriodCard label="Bu Hafta" revenue={data.week.revenue} count={data.week.count} />
        <PeriodCard label="Bu Ay" revenue={data.month.revenue} count={data.month.count} />
      </View>

      <SectionCard title="En Çok Satan Ürünler" icon="trophy-outline">
        {data.topProducts.length === 0 ? (
          <Text style={styles.noData}>Henüz satış verisi yok</Text>
        ) : (
          data.topProducts.map((p, i) => (
            <View key={p.productId} style={styles.rankRow}>
              <Text style={styles.rank}>#{i + 1}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.rankName}>{p.productName}</Text>
                <Text style={styles.rankSub}>{p.totalQty} adet satıldı</Text>
              </View>
              <Text style={styles.rankRevenue}>{formatCurrency(p.totalRevenue)}</Text>
            </View>
          ))
        )}
      </SectionCard>

      <SectionCard title="Son 7 Günlük Satış" icon="bar-chart-outline">
        {data.last7Days.map(day => (
          <View key={day.date} style={styles.dayRow}>
            <Text style={styles.dayDate}>{day.label}</Text>
            <View style={styles.dayBar}>
              <View style={[styles.dayBarFill, {
                width: `${data.maxDayRevenue > 0 ? (day.revenue / data.maxDayRevenue) * 100 : 0}%`,
              }]} />
            </View>
            <Text style={styles.dayRevenue}>{formatCurrency(day.revenue)}</Text>
          </View>
        ))}
      </SectionCard>

      <SectionCard title="Özet" icon="stats-chart-outline">
        <StatRow label="Toplam Satış" value={data.all.count.toString()} />
        <StatRow label="Toplam Ciro" value={formatCurrency(data.all.revenue)} />
        <StatRow label="Ortalama Satış Tutarı" value={formatCurrency(data.all.avgSale)} />
        <StatRow label="Toplam Ürün" value={data.productCount.toString()} />
        <StatRow label="Stok Değeri (Satış Fiyatı)" value={formatCurrency(data.stockValue)} />
      </SectionCard>
    </ScrollView>
  );
}

function PeriodCard({ label, revenue, count }) {
  return (
    <View style={styles.periodCard}>
      <Text style={styles.periodLabel}>{label}</Text>
      <Text style={styles.periodRevenue}>{formatCurrency(revenue)}</Text>
      <Text style={styles.periodCount}>{count} satış</Text>
    </View>
  );
}

function SectionCard({ title, icon, children }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Ionicons name={icon} size={20} color={THEME.primary} />
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function StatRow({ label, value }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function computeStats(sales, products) {
  const now = new Date();
  const todayStr = now.toDateString();

  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay() + 1);
  startOfWeek.setHours(0, 0, 0, 0);

  const aggregate = (arr) => ({
    count: arr.length,
    revenue: arr.reduce((s, x) => s + x.total, 0),
  });

  const todaySales = sales.filter(s => new Date(s.date).toDateString() === todayStr);
  const weekSales = sales.filter(s => new Date(s.date) >= startOfWeek);
  const monthSales = sales.filter(s => {
    const d = new Date(s.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  // Top products
  const productMap = {};
  sales.forEach(s => {
    if (!productMap[s.productId]) {
      productMap[s.productId] = { productId: s.productId, productName: s.productName, totalQty: 0, totalRevenue: 0 };
    }
    productMap[s.productId].totalQty += s.quantity;
    productMap[s.productId].totalRevenue += s.total;
  });
  const topProducts = Object.values(productMap)
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 5);

  // Last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (6 - i));
    const dateStr = d.toDateString();
    const daySales = sales.filter(s => new Date(s.date).toDateString() === dateStr);
    const revenue = daySales.reduce((s, x) => s + x.total, 0);
    return {
      date: dateStr,
      label: d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric' }),
      revenue,
    };
  });
  const maxDayRevenue = Math.max(...last7Days.map(d => d.revenue), 1);

  const allRevenue = sales.reduce((s, x) => s + x.total, 0);
  const stockValue = products.reduce((s, p) => s + p.price * p.stock, 0);

  return {
    today: aggregate(todaySales),
    week: aggregate(weekSales),
    month: aggregate(monthSales),
    all: {
      count: sales.length,
      revenue: allRevenue,
      avgSale: sales.length > 0 ? allRevenue / sales.length : 0,
    },
    topProducts,
    last7Days,
    maxDayRevenue,
    productCount: products.length,
    stockValue,
  };
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.background },
  periodRow: { flexDirection: 'row', padding: 12, gap: 8 },
  periodCard: {
    flex: 1,
    backgroundColor: THEME.card,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  periodLabel: { fontSize: 12, color: THEME.textSecondary, marginBottom: 4 },
  periodRevenue: { fontSize: 14, fontWeight: 'bold', color: THEME.primary },
  periodCount: { fontSize: 11, color: THEME.textSecondary, marginTop: 2 },
  card: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    margin: 12,
    marginTop: 0,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: THEME.text },
  noData: { color: THEME.textSecondary, textAlign: 'center', paddingVertical: 16 },
  rankRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: THEME.border },
  rank: { fontSize: 16, fontWeight: 'bold', color: THEME.primary, width: 32 },
  rankName: { fontSize: 14, fontWeight: '600', color: THEME.text },
  rankSub: { fontSize: 12, color: THEME.textSecondary },
  rankRevenue: { fontSize: 14, fontWeight: 'bold', color: THEME.success },
  dayRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 },
  dayDate: { fontSize: 12, color: THEME.textSecondary, width: 60 },
  dayBar: { flex: 1, height: 10, backgroundColor: THEME.border, borderRadius: 5, overflow: 'hidden' },
  dayBarFill: { height: '100%', backgroundColor: THEME.primary, borderRadius: 5 },
  dayRevenue: { fontSize: 12, fontWeight: '600', color: THEME.text, width: 70, textAlign: 'right' },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  statLabel: { fontSize: 14, color: THEME.textSecondary },
  statValue: { fontSize: 14, fontWeight: 'bold', color: THEME.text },
});
