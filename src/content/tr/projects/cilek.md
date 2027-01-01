---
title: Çilek
shortDescription: Büyük klasörlerde son oluşturulan veya değiştirilen dosyaları bulan, paralel SSD taraması ve uzun dosya yolu yeniden adlandırma destekli ~310 KB’lık C# Windows aracı.
---

## Nedir?

Çilek; C#, WinForms ve .NET Framework 4.5 ile yazılmış, Türkçe arayüzlü ve kurulum gerektirmeyen
yaklaşık 310 KB’lık tek dosya bir Windows aracı. Windows 8’den Windows 11’e kadar ek çalışma
zamanı kurmadan çalışır. Kaynak kodu kapalı.

## Özellikler

- **Tarih aralığına göre tarama**: Son 24 saat, son 7 gün ya da özel bir tarih aralığında
  oluşturulan veya değiştirilen dosya ve klasörleri arka planda, arayüzü dondurmadan listeler.
- **Anlık filtreleme**: Yeniden tarama yapmadan Türkçe karakter esnekliğiyle (`sirket` →
  `Şirket`), joker karakterlerle (`*.xlsx`, `rapor*`), uzantı ve boyuta göre arama.
- **Paralel SSD taraması**: İsteğe bağlı çok iş parçacıklı tarama (8 iş parçacığına kadar) ile
  yüz binlerce öğeyi saniyeler içinde tarar.
- **Uzun yol onarımı (`\\?\`)**: 260 karakteri aşan ve eski Windows Gezgini’nin dokunamadığı
  yolları süzüp Win32 genişletilmiş yol API’siyle güvenle yeniden adlandırmayı sağlar.
