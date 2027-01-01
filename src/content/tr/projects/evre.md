---
title: Evre
shortDescription: Sunucu ve kanal yapısına sahip, TeamSpeak düzeyinde ses kalitesi, donanım hızlandırmalı ekran paylaşımı ve açık bot SDK’sı sunan, Rust tabanlı iletişim platformu.
---

## Nedir?

Evre; sunucu ve kanal düzeniyle çalışan, ses, metin ve ekran paylaşımına odaklı bir iletişim
platformu. Ağır tarayıcı tabanlı uygulamalara göre çok daha hafif kalırken ses kalitesini
merkeze alacak şekilde tasarlandı. Ayrıntılar [evre.chat](https://evre.chat) adresinde.

Masaüstü sürümleri Windows, macOS (Universal, noter onaylı) ve Linux (AppImage ve `.deb`) için
yayında; yanında Android ve iOS uygulamaları da var. Platform şu an erken erişimde. Çekirdek
kaynak kodu kapalı, bot ekosistemi ise açık.

## Ses ve medya yaklaşımı

- **Kaynak başına ses profili**: Tüm kanalı tek bir Opus kipine kilitlemek yerine her ses
  kaynağı kendi ayarıyla gönderiliyor (64–256 kbps; Ses, HD Ses ve Stüdyo profilleri). Böylece
  konuşan kişilerle müzik botu aynı kanalda birbirini bozmadan çalışıyor.
- **Üç kademeli gürültü engelleme**: Kapalı, Standart (RNNoise) ve Güçlü (DeepFilterNet)
  seçeneklerinin yanında otomatik ses algılama, elle dB eşiği ve bas-konuş kipleri.
- **Sessiz rota değişikliği yok**: Ses, kamera ve dosyalar varsayılan olarak sunucu üzerinden
  akar. Doğrudan bağlantı (P2P) seçilen ses kanalları ve ekran paylaşımları ise sessizce başka
  bir yola düşmeden doğrudan çalışır.
- **Donanım hızlandırmalı ekran paylaşımı**: LiveKit Rust SDK’sının özelleştirilmiş bir çatalı
  üzerinde donanım H.264 kodlayıcıları, imleç yakalama ve Linux çapraz derleme desteği.

## Mimari

- **Rust çekirdeği**: Paylaşılan protokol ve yetki katmanları, sunucu ikilisi (API, geçit,
  işçi ve faturalama rolleri), medya motoru ve E2EE destekli istemci çekirdeği.
- **Masaüstü ve mobil**: Windows, macOS ve Linux’ta Tauri 2 + Svelte 5; mobilde doğal Android
  ve iOS uygulamaları.
- **Veri ve mesajlaşma**: Kalıcı veri için PostgreSQL, önbellek için Valkey ve iç mesajlaşma
  için NATS.
- **Bot platformu**: Herkese açık Rust ve TypeScript Bot SDK’ları. Kullanıcılar botlarını kendi
  bilgisayarlarında çalıştırıyor; açık kaynak [Evre Panda](/projects/evre-panda/) müzik botu da
  bu SDK üzerine kurulu.
