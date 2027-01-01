---
title: Rocket-Up — Yüksek Güçlü Roket Simülasyonu
shortDescription: Yüksek güçlü roketler için bir uçuş simülasyonu. 2020’de tek bir iş için yazdığım Python prototipiyle başladı. Şimdi onu modern C++ ile, açık kaynak bir aerodinamik simülasyon motoru olarak baştan yazıyorum.
---

## Nedir?

Rocket-Up, yüksek güçlü roketler için yazdığım bir uçuş simülasyonu. Ortada iki ayrı proje yok:
2020’deki Python prototipi de şimdi modern C++ ile baştan yazdığım aerodinamik simülasyon motoru
da aynı proje, sadece zamanla şekil değiştirdi. Yeni sürüm açık kaynak ve MIT Lisansı ile
yayımlanıyor.

## Ne değişti?

2020’deki prototip tek bir iş için yazılmıştı; genel amaçlı bir araç değildi.

Yeni sürümde işe tersinden başladım. Tek ve sabit bir model yok; simülasyon parçalardan
oluşuyor. Roket, bileşenleri birleştirilerek kuruluyor ve bir gezegenin ortamında uçuyor.
Uçuşun ayrıntıları koda yazılmıyor, ayar olarak veriliyor. Fizik hesaplarının hızlı olması
gerekiyor; bunu C++ sağlıyor. Bu hesapların her parçası da kodda ayrı bir yerde duruyor.
Böylece bir parçayı gerisine dokunmadan test edebiliyor, iyileştirebiliyor ya da
değiştirebiliyorum.

## Şu an neler var?

Rocket-Up, CMake ile derlenen yeniden kullanılabilir bir **C++17** kütüphanesi ve komut satırı
aracı olarak çalışıyor:

- **Parçalı roket ağacı**: burun konileri, gövde tüpleri, geçişler, kanatçıklar, fırlatma
  pabuçları, motor yatakları, paraşütler, şeritler ve faydalı yükler.
- **Veriye dayalı motorlar**: RASP `.eng`, RockSim `.rse`, ThrustCurve `.csv` ve `.rumotor`
  JSON motor dosyalarını okuyor; itki eğrisini doğrusal, spline, Akima veya PCHIP ile ara
  değerliyor ve ortam basıncına göre düzeltiyor.
- **Birden çok gezegen**: Dünya (1976 ABD Standart Atmosferi), Mars (NASA Glenn) ve Ay hazır
  geliyor; başka gezegenler de JSON ile tanımlanabiliyor.
- **Aerodinamik ve uçuş fiziği**: Barrowman basınç merkezi hesabı, Mach ve hücum açısına bağlı
  sürükleme modeli, 6 serbestlik dereceli katı cisim veya 3 serbestlik dereceli noktasal kütle
  dinamiği, rüzgâr modelleri ve seçilebilir sayısal çözücüler (Euler, RK4, uyarlamalı
  Dormand-Prince RK45).
- **Çoklu gövde kurtarma ve Monte Carlo**: ayrılan kademeler ve faydalı yükler bağımsız
  cisimler olarak yere kadar takip ediliyor; paralel Monte Carlo koşularıyla iniş dağılım
  elipsleri çiziliyor.
- **Donanım döngüsünde test ve dışa aktarım**: benzetilmiş barometre, IMU ve GPS verilerini seri
  port üzerinden gerçek bir uçuş bilgisayarına (örneğin
  [Rocket-Up-Filters](/projects/rocket-up-filters/) ile çalışan bir karta) akıtıyor; CSV, JSON,
  Google Earth KML, SVG roket çizimleri ve etkileşimli HTML uçuş raporları üretiyor.

## Sırada ne var?

- C++ çekirdeğinin üzerinde çalışan, çok platformlu bir masaüstü arayüz.
- Ek itki ve kademe modelleri.
- Büyük Monte Carlo koşuları için ekran kartı (GPU) hızlandırması.

## Nereden geliyor?

Bu simülasyon, roketlerle uğraştığım yılların devamı. 2019–2022 arasında İstanbul Üniversitesi
Roket ve Uzay Kulübünün başkan yardımcısıydım. Ekibimizle üç roket tasarlayıp ürettik: bir alçak irtifa
roketi (5.000 ft) ve iki yüksek irtifa roketi (10.000 ft). Bu roketlerde uçuş elektroniğinin
(aviyonik) yazılımını ve paraşütü açan kontrol sistemini tek başıma geliştirdim. Roketlerden bu
simülasyona uzanan hikâyeyi [Hakkımda sayfasında](/about/#journey) anlatıyorum.
