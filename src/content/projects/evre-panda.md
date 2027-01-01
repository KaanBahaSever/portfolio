---
title: Evre Panda
shortDescription: An open-source, self-hosted Rust music bot for Evre voice channels built on the Evre Bot SDK, with loudness normalisation, interactive buttons and five languages.
isOpenSource: true
repositoryUrl: https://github.com/KaanBahaSever/evre-panda
liveUrl: https://evre.chat/en/panda/
techStack: [Rust, FFmpeg]
stage: production
since: 2026
featured: false
order: 8
date: 2026-12-11
---

## What it is

Evre Panda is the open-source reference music bot for [Evre](/projects/evre/) servers, written
in Rust on top of the Evre Bot SDK. Users run it on their own computer, home server or VPS: the
bot connects outbound only and needs no open inbound ports.

## Features

- **Audio sources**: plays YouTube, SoundCloud, direct audio streams and any source supported by
  `yt-dlp`, processed through FFmpeg.
- **Playback and controls**: queue management, repeat, shuffle, an interactive now-playing panel
  with buttons and automatic loudness normalisation so tracks play at a consistent volume.
- **Five languages at once**: replies and panel labels support English, Turkish, French, German
  and Spanish, and commands work across all five languages simultaneously.
- **Prebuilt binaries**: distributed for Windows (`x64`) and Linux (`x86_64`) with SHA-256
  checksums alongside source builds for macOS.
