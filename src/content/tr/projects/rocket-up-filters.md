---
title: Rocket-Up-Filters
shortDescription: 'Roket uçuş bilgisayarları için tek başlıklı C++11 durum kestirimi ve uçuş olayı tespiti kütüphanesi: heap ve STL bağımlılığı olmayan 3 durumlu Kalman irtifa filtresi.'
---

## Nedir?

Rocket-Up-Filters, [Rocket-Up](/projects/rocket-up/) simülatörünün uçuş yazılımı eşlikçisi.
Heap ayırmayan ve STL bağımlılığı bulunmayan tek başlıklı bir **C++11** kütüphanesi olduğu için
aynı kod hem gömülü kartlarda (Arduino AVR, ESP32, Teensy, RP2040, STM32) hem de test amaçlı
olarak masaüstü bilgisayarlarda çalışıyor.

## Bileşenler

- **3 durumlu Kalman filtresi (`AltitudeKalman`)**: Barometre irtifası ile eksenel ivmeölçer
  verisini birleştirerek irtifa, dikey hız ve dikey ivmeyi matris tersi almadan skaler
  güncellemelerle kestirir; anormal okumaları elemek için yenilik (innovation) değerini sunar.
- **Uçuş olayı durum makinesi (`FlightDetector`)**: `Pad → Boost → Coast → Drogue → Main →
  Landed` evrelerini hatalı tetiklemeye karşı kilitleme korumalarıyla izler; farklı hızlarda
  çalışan sensörleri (örneğin 200 Hz IMU ile 50 Hz barometre) sorunsuz yönetir.
- **Uçuş öncesi test**: BMP280 + MPU6050 için eksiksiz bir Arduino uçuş bilgisayarı örneği
  içerir ve gerçek ateşleyiciler bağlanmadan önce Rocket-Up’ın donanım döngüsü akışıyla
  doğrudan test edilebilir.
