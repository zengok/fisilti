export function formatCurrency(amount) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateShort(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export const CATEGORIES = [
  'Kadın Parfümü',
  'Erkek Parfümü',
  'Unisex',
  'Çocuk',
  'Ev Kokusu',
  'Diğer',
];

export const THEME = {
  primary: '#6B2FA0',
  primaryLight: '#9B59D8',
  primaryDark: '#4A1F70',
  secondary: '#F5A623',
  success: '#27AE60',
  danger: '#E74C3C',
  warning: '#F39C12',
  background: '#F8F5FC',
  card: '#FFFFFF',
  text: '#2C1654',
  textSecondary: '#7B6A8E',
  border: '#E8DEF8',
};
