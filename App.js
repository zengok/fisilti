import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import DashboardScreen from './src/screens/DashboardScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import AddProductScreen from './src/screens/AddProductScreen';
import SalesScreen from './src/screens/SalesScreen';
import AddSaleScreen from './src/screens/AddSaleScreen';
import StockScreen from './src/screens/StockScreen';
import ReportsScreen from './src/screens/ReportsScreen';
import { THEME } from './src/utils/helpers';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const stackOptions = {
  headerStyle: { backgroundColor: THEME.primary },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

function ProductsStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Products" component={ProductsScreen} options={{ title: 'Ürünler' }} />
      <Stack.Screen
        name="AddProduct"
        component={AddProductScreen}
        options={({ route }) => ({ title: route.params?.product ? 'Ürünü Düzenle' : 'Yeni Ürün' })}
      />
    </Stack.Navigator>
  );
}

function SalesStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Sales" component={SalesScreen} options={{ title: 'Satışlar' }} />
      <Stack.Screen name="AddSale" component={AddSaleScreen} options={{ title: 'Satış Ekle' }} />
    </Stack.Navigator>
  );
}

function StockStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Stock" component={StockScreen} options={{ title: 'Stok Yönetimi' }} />
    </Stack.Navigator>
  );
}

function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Fışıltı Parfüm' }} />
    </Stack.Navigator>
  );
}

function ReportsStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Reports" component={ReportsScreen} options={{ title: 'Raporlar' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: THEME.primary,
          tabBarInactiveTintColor: THEME.textSecondary,
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopColor: THEME.border,
            height: 62,
            paddingBottom: 8,
            paddingTop: 4,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          tabBarIcon: ({ focused, color, size }) => {
            const icons = {
              HomeTab: focused ? 'home' : 'home-outline',
              ProductsTab: focused ? 'cube' : 'cube-outline',
              SalesTab: focused ? 'bag' : 'bag-outline',
              StockTab: focused ? 'layers' : 'layers-outline',
              ReportsTab: focused ? 'bar-chart' : 'bar-chart-outline',
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="HomeTab" component={DashboardStack} options={{ title: 'Ana Sayfa' }} />
        <Tab.Screen name="ProductsTab" component={ProductsStack} options={{ title: 'Ürünler' }} />
        <Tab.Screen name="SalesTab" component={SalesStack} options={{ title: 'Satışlar' }} />
        <Tab.Screen name="StockTab" component={StockStack} options={{ title: 'Stok' }} />
        <Tab.Screen name="ReportsTab" component={ReportsStack} options={{ title: 'Raporlar' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
