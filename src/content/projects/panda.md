---
title: Panda
shortDescription: A lightweight, open-source music bot for TeamSpeak 6 and TeamSpeak 3 with a web panel, local song cache, 10-band equaliser and REST API, built in C# on .NET 10.
isOpenSource: true
repositoryUrl: https://github.com/KaanBahaSever/panda
liveUrl: https://kaanbahasever.github.io/panda/
techStack: ['C#', '.NET', Docker]
stage: production
since: 2026
featured: false
order: 1
date: 2026-12-22
---

## What it is

Panda is an open-source music bot that speaks the TeamSpeak 6 and TeamSpeak 3 protocols
directly, with no desktop client, no plugins and no YouTube API key required. It runs at roughly
130 MB of RAM and ships with a web panel and mobile PWA. More at
[kaanbahasever.github.io/panda](https://kaanbahasever.github.io/panda/).

## Features

- **Direct protocol support**: connects straight to TeamSpeak servers and can manage several bot
  instances from one panel.
- **Broad audio sources**: plays from YouTube, YouTube Music, SoundCloud, Bandcamp, Spotify,
  Apple Music, Deezer and Tidal links, direct audio files and internet radio stations.
- **Local song library and prefetching**: caches requested tracks locally so repeat requests
  start immediately, and prefetches the next track in the queue for gapless playback.
- **Audio processing**: 10-band equaliser, audio effects, crossfade, SponsorBlock skipping and
  automatic −14 LUFS loudness levelling.
- **Web panel, roles and API**: drag-and-drop queue, playlists, live logs, five interface
  languages (EN, TR, FR, DE, PT-BR), panel roles (`Admin`, `DJ`, `Bot Owner`), per-command
  TeamSpeak permissions and token-authenticated REST endpoints.

## Deployment

Panda runs on Linux (`x86_64` and `arm64`, with a one-line `systemd` installer), Docker Compose,
Windows and macOS, and is licensed under OSL-3.0.
