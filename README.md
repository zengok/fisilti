# Fışıltı Parfüm — Stok & Satış Takip

React Native / Expo ile geliştirilmiş parfüm şirketi mobil uygulaması.

## Özellikler

- **Ana Sayfa**: Günlük satış, toplam ciro, düşük stok uyarıları
- **Ürünler**: Parfüm ekleme/düzenleme/silme, kategori, marka, boyut, fiyat, stok bilgisi
- **Satışlar**: Anlık satış kaydı, filtreleme (Bugün / Bu Hafta / Bu Ay), satış silme
- **Stok Yönetimi**: Stok ekleme/çıkarma, renk kodlu stok durumu
- **Raporlar**: Dönemsel ciro, en çok satan ürünler, 7 günlük grafik

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Uygulamayı başlat
npx expo start
```

Expo Go uygulamasıyla telefonunuzda QR kodu okutarak çalıştırabilirsiniz.

## Teknolojiler

- React Native + Expo ~50
- React Navigation (Tab + Stack)
- AsyncStorage (yerel veri saklama)
- @expo/vector-icons
