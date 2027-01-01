---
title: Evre Panda
shortDescription: Evre ses kanalları için Evre Bot SDK üzerine Rust ile yazılmış, kendi sunucunuzda çalışan açık kaynak müzik botu; ses seviyesi dengeleme ve beş dil desteği sunar.
---

## Nedir?

Evre Panda, [Evre](/projects/evre/) sunucuları için Evre Bot SDK üzerine Rust ile yazılmış açık
kaynak referans müzik botu. Kullanıcılar botu kendi bilgisayarında, ev sunucusunda ya da
VPS’inde çalıştırır; bot yalnızca dışa doğru bağlantı açar, herhangi bir gelen port gerektirmez.

## Özellikler

- **Ses kaynakları**: `yt-dlp` destekli YouTube, SoundCloud ve doğrudan ses akışlarını FFmpeg
  üzerinden işleyip çalar.
- **Oynatma ve kontroller**: Sıra yönetimi, tekrar, karıştırma, düğmeli etkileşimli oynatma
  paneli ve şarkıların benzer ses yüksekliğinde çalması için otomatik ses seviyesi dengeleme.
- **Aynı anda beş dil**: Yanıtlar ve panel Türkçe, İngilizce, Fransızca, Almanca ve İspanyolca
  destekler; komutlar beş dilde birden çalışır.
- **Hazır derlemeler**: Windows (`x64`) ve Linux (`x86_64`) için SHA-256 doğrulamalı hazır
  paketler ve macOS için kaynak koddan derleme desteği.
