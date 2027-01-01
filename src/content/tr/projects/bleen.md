---
title: bleen
shortDescription: Yerel klasörler ve ağ paylaşımları için kendi diskinizde tutulan, tarihli ve doğrulanmış artımlı ZIP yedekleme uygulaması. Go, Wails ve Svelte ile geliştirildi.
---

## Nedir?

bleen; `\\SERVER\Root\_proje` gibi ağ paylaşımları da dâhil olmak üzere çalışma klasörlerini
kendi diskinize tarihli ve doğrulanmış biçimde yedekleyen bir masaüstü ve komut satırı aracı.
Şu an kapalı betada; ayrıntılar
[kaanbahasever.github.io/bleen](https://kaanbahasever.github.io/bleen/) adresinde.

## Nasıl çalışır?

- **İlk seferden sonra yalnızca değişiklikler**: İlk çalıştırmada tam yedek alır, sonraki
  günlerde yalnızca değişen dosyaları kaydederek disk alanını verimli kullanır.
- **Standart ZIP dosyaları**: Yedekler bleen kurulu olmasa bile açabileceğiniz doğrulanmış ZIP
  arşivleri olarak tutulur; isteğe bağlı parola şifrelemesi desteklenir.
- **Tek adımda geri yükleme**: Herhangi bir günün yedeğini tek tıklama ya da komutla geri
  alabilirsiniz; geri yükleme hiçbir zaman lisans gerektirmez.
- **Masaüstü ve komut satırı**: Go, Wails v2 ve Svelte ile yazılmış masaüstü arayüzünün yanında
  otomasyona uygun `bleenctl` komut satırı aracı da bulunuyor.

Kaynak kodu kapalı; herkese açık GitHub deposu yalnızca tanıtım sitesini barındırıyor.
