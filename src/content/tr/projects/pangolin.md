---
title: Pangolin
shortDescription: Go ile yazılmış, çok platformlu ve yerel öncelikli parola kasası. Argon2id anahtar türetme ile SQLCipher ve XChaCha20-Poly1305 üzerinden çift katmanlı şifreleme sunar.
---

## Nedir?

Pangolin; Windows, macOS ve Linux için Go ve Fyne ile yazılmış, açık kaynak ve yerel öncelikli
bir parola kasası. Hesap, sunucu ya da arka plan eşitlemesi yok; ağa yalnızca ayarlardaki
güncelleme kontrolü düğmesine bastığınızda bağlanıyor. Ayrıntılar
[kaanbahasever.github.io/pangolin](https://kaanbahasever.github.io/pangolin/) adresinde.

## Güvenlik tasarımı

- **Disk üzerinde çift şifreleme**: Kasa dosyasının tamamı SQLCipher ile şifreleniyor; her
  parola ve not ayrıca kendi başına XChaCha20-Poly1305 ile mühürleniyor.
- **Argon2id anahtar türetme**: Kasayı tek bir ana parola açıyor ve bu parola diske hiçbir
  zaman kaydedilmiyor.
- **Sessiz koruma alışkanlıkları**: Hareketsizlikte otomatik kilit, kopyalanan parolanın birkaç
  saniye sonra panodan silinmesi ve her değişikliğin anında diske yazılması.

## Günlük kullanım

Her şey tek bir pencerede: yazarken anlık arama, seçme ve kopyalama, yerleşik parola üretici,
açık ve koyu temalar, anında değiştirilebilen Türkçe ve İngilizce arayüz. MIT Lisansı ile
yayımlanıyor.
