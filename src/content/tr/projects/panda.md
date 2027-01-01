---
title: Panda
shortDescription: TeamSpeak 6 ve TeamSpeak 3 için C# (.NET 10) ile yazılmış, web panelli, yerel şarkı önbellekli, 10 bant ekolayzırlı ve REST API’li hafif açık kaynak müzik botu.
---

## Nedir?

Panda; masaüstü istemciye, eklentiye ya da YouTube API anahtarına gerek duymadan doğrudan
TeamSpeak 6 ve TeamSpeak 3 protokolleriyle konuşan açık kaynak bir müzik botu. Yaklaşık 130 MB
bellek tüketiyor ve yanında modern bir web paneliyle mobil PWA geliyor. Ayrıntılar
[kaanbahasever.github.io/panda](https://kaanbahasever.github.io/panda/) adresinde.

## Neler var?

- **Doğrudan protokol desteği**: TeamSpeak sunucusuna kendisi bağlanıyor; tek panel üzerinden
  birden fazla bot yönetilebiliyor.
- **Geniş kaynak desteği**: YouTube, YouTube Music, SoundCloud, Bandcamp, Spotify, Apple Music,
  Deezer ve Tidal bağlantıları, doğrudan ses dosyaları ve internet radyolarını çalıyor.
- **Yerel şarkı önbelleği ve ön yükleme**: İstenen parçaları diske önbelleğe alıyor, sıradaki
  parçayı önceden hazırlayarak şarkılar arasındaki boşluğu kaldırıyor.
- **Ses işleme**: 10 bant ekolayzır, ses efektleri, çapraz geçiş, SponsorBlock atlama ve
  otomatik −14 LUFS ses seviyesi dengeleme.
- **Web paneli, roller ve API**: Sürükle-bırak kuyruk, çalma listeleri, canlı kayıtlar, beş
  arayüz dili (TR, EN, FR, DE, PT-BR), panel rolleri (`Admin`, `DJ`, `Bot Owner`), komut bazlı
  TeamSpeak izinleri ve anahtar tabanlı REST API.

## Kurulum ve lisans

Linux (`x86_64` ve `arm64` için tek satırlık `systemd` kurulumu), Docker Compose, Windows ve
macOS üzerinde çalışıyor; OSL-3.0 lisansıyla açık kaynak olarak yayımlanıyor.
