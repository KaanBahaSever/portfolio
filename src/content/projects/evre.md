---
title: Evre
shortDescription: A communication platform with servers and channels, TeamSpeak-grade voice, hardware-accelerated screen sharing and an open bot SDK, built in Rust for desktop and mobile.
isOpenSource: false
liveUrl: https://evre.chat
techStack: [Rust, TypeScript, Svelte, PostgreSQL]
stage: early-access
since: 2026
featured: true
order: 5
date: 2026-12-30
---

## What it is

Evre is a voice, text and screen-sharing communication platform built around hosted servers and
channels, designed to stay lighter than browser-heavy chat apps while keeping voice quality at
the centre. More at [evre.chat](https://evre.chat).

Desktop builds ship for Windows, macOS (Universal, notarized) and Linux (AppImage and `.deb`),
alongside native Android and iOS clients. The platform is live in early access; the core source
code is private, while the bot ecosystem is open.

## Voice and media design

- **Per-source audio profiles**: instead of forcing an entire voice channel onto one Opus mode,
  each source sends with its own setting (64–256 kbps, voice, HD voice or studio), so spoken
  conversation and a music bot can share the same channel cleanly.
- **Three-stage noise suppression**: selectable Off, RNNoise or DeepFilterNet processing, paired
  with automatic voice detection, manual dB thresholds or push-to-talk.
- **Explicit routing with no silent fallbacks**: voice, video and files relay through the server
  by default; channels or screen shares configured for direct peer-to-peer stay direct rather
  than switching routes silently.
- **Hardware-accelerated screen sharing**: backed by a custom fork of the LiveKit Rust SDK with
  vendor H.264 encoders, cursor capture and Linux cross-builds.

## Architecture

- **Rust core**: shared protocol, entitlement and permission crates, the server binary (API,
  gateway, worker and billing roles), media engine and end-to-end encrypted client core.
- **Desktop and mobile clients**: Tauri 2 and Svelte 5 on Windows, macOS and Linux, with native
  clients on Android and iOS.
- **Data and messaging**: PostgreSQL for persistent state, Valkey for caching and NATS for
  internal messaging.
- **Bot platform**: public Rust and TypeScript Bot SDKs. Customers run bots on their own
  machines; [Evre Panda](/projects/evre-panda/) is an open-source reference music bot built on
  the SDK.
