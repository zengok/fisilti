import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  PRODUCTS: 'fisilti_products',
  SALES: 'fisilti_sales',
};

// --- PRODUCTS ---

export async function getProducts() {
  try {
    const data = await AsyncStorage.getItem(KEYS.PRODUCTS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function saveProduct(product) {
  const products = await getProducts();
  const idx = products.findIndex(p => p.id === product.id);
  if (idx >= 0) {
    products[idx] = product;
  } else {
    products.push(product);
  }
  await AsyncStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
}

export async function deleteProduct(productId) {
  const products = await getProducts();
  const updated = products.filter(p => p.id !== productId);
  await AsyncStorage.setItem(KEYS.PRODUCTS, JSON.stringify(updated));
}

export async function updateProductStock(productId, delta) {
  const products = await getProducts();
  const idx = products.findIndex(p => p.id === productId);
  if (idx >= 0) {
    products[idx].stock = Math.max(0, products[idx].stock + delta);
    await AsyncStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
    return products[idx];
  }
  return null;
}

// --- SALES ---

export async function getSales() {
  try {
    const data = await AsyncStorage.getItem(KEYS.SALES);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function addSale(sale) {
  const sales = await getSales();
  sales.unshift(sale);
  await AsyncStorage.setItem(KEYS.SALES, JSON.stringify(sales));
  // Reduce stock
  await updateProductStock(sale.productId, -sale.quantity);
}

export async function deleteSale(saleId) {
  const sales = await getSales();
  const sale = sales.find(s => s.id === saleId);
  const updated = sales.filter(s => s.id !== saleId);
  await AsyncStorage.setItem(KEYS.SALES, JSON.stringify(updated));
  if (sale) {
    // Restore stock
    await updateProductStock(sale.productId, sale.quantity);
  }
}

// --- STATS ---

export async function getDashboardStats() {
  const [products, sales] = await Promise.all([getProducts(), getSales()]);

  const today = new Date().toISOString().slice(0, 10);
  const todaySales = sales.filter(s => s.date.slice(0, 10) === today);

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const todayRevenue = todaySales.reduce((sum, s) => sum + s.total, 0);
  const lowStock = products.filter(p => p.stock <= p.minStock);
  const outOfStock = products.filter(p => p.stock === 0);

  return {
    totalProducts: products.length,
    totalRevenue,
    todayRevenue,
    todaySaleCount: todaySales.length,
    lowStockCount: lowStock.length,
    outOfStockCount: outOfStock.length,
    lowStockProducts: lowStock,
  };
}
