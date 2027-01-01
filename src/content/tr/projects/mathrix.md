---
title: MathRix
shortDescription: Rust ve GPUI ile yazılmış; yerel, deterministik, GPU hızlandırmalı açık kaynak matematik çalışma ortamı. İnsanlar için tasarlandı, yapay zekâ ajanlarıyla da konuşabiliyor.
---

## Nedir?

MathRix; Windows, macOS ve Linux için Rust ve GPU hızlandırmalı
[GPUI](https://github.com/zed-industries/zed/tree/main/crates/gpui) arayüzüyle yazılmış açık
kaynak bir matematik çalışma ortamı. Eski masaüstü matematik araçlarının anlaşılır çalışma
sayfası hissini modern bir sembolik ve sayısal motorla buluşturuyor; arayüzü Türkçe ve İngilizce
destekliyor.

Daha önceki C++ ve C# matematik kütüphanesi denemelerimden sonra sıfırdan Rust ile bağımsız bir
uygulama olarak şekillendi. Şu an erken geliştirme (pre-alpha) aşamasında.

## Temel ilkeler

- **Kesin sonuç ve garantili ondalık bir arada**: Bir ifade hem tam sembolik hâlini (örneğin
  `2 + 2√2`) hem de her basamağı aralık/küre aritmetiğiyle doğrulanmış yüksek duyarlıklı
  ondalık değerini birlikte verir.
- **Dürüst adım adım çözüm**: Adımlar izlenebilir bir yeniden yazım motorundan gelir. Gerçek bir
  eğitsel ara adım yoksa MathRix uydurma adımlar göstermek yerine sonucu doğrulanmış olarak
  işaretler.
- **Üç değerli doğrulama**: Her kontrol `proven` (kanıtlandı), `refuted` (karşı örnekle
  çürütüldü) ya da `unknown` (bilinmiyor) döner; sayısal denemeler asla kanıt gibi sunulmaz.
- **Donmayan çalışma sayfası**: Tüm sembolik hesaplar yerel IPC üzerinden yalıtılmış ayrı bir
  işçi sürecinde koşar; iptal tuşu takılan bir hesabı anında sonlandırır.
- **34 lisans dersi kapsamı**: Analiz ve topolojiden kriptografi ve kodlama teorisine kadar 34
  lisans matematik dersinin hesap, doğrulama ve çizim ihtiyaçlarını karşılayacak şekilde
  [Açık Matematik](/projects/acik-matematik/) müfredatıyla paralel kurgulandı.

## Mimari

Tek bir `mathrix` ikilisi dört rolü birden üstleniyor: GPUI masaüstü uygulaması (`wgpu` ile
grafik çizimi), yalıtılmış sembolik işçi süreci, komut satırı aracı (CLI) ve JSON-RPC 2.0 MCP
sunucusu. İçinde gömülü bir dil modeli, bulut hesabı veya telemetri yok; dışarıdaki yapay zekâ
ajanları MathRix’i yerelde deterministik bir matematik doğrulayıcısı olarak kullanabiliyor.

Sembolik gösterim, ayrıştırma, sadeleştirme ve çözücüler Rust ile yazıldı. Ağır sayı teorisi ve
keyfî duyarlıklı hesaplar için işçi süreci çalışma zamanında FLINT 3 (Arb ve Calcium), GMP ve
MPFR kütüphanelerini yüklüyor.
