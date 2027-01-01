---
title: Pangolin
shortDescription: A local-first, cross-platform password vault in Go with Argon2id key derivation and double encryption via SQLCipher and XChaCha20-Poly1305.
isOpenSource: true
repositoryUrl: https://github.com/KaanBahaSever/pangolin
liveUrl: https://kaanbahasever.github.io/pangolin/
techStack: [Go, Fyne, SQLCipher]
stage: production
since: 2026
featured: false
order: 3
date: 2026-10-11
---

## What it is

Pangolin is an open-source, local-first desktop password keeper written in Go with Fyne for
Windows, macOS and Linux. There is no account, no cloud server and no background sync — the
only network request it ever makes is an explicit user-triggered update check against GitHub
Releases. More at [kaanbahasever.github.io/pangolin](https://kaanbahasever.github.io/pangolin/).

## Security design

- **Double encryption at rest**: the vault file is encrypted as a whole with SQLCipher, and each
  stored secret and note is sealed individually with XChaCha20-Poly1305.
- **Argon2id key derivation**: one master password unlocks the vault and is never stored on
  disk.
- **Quiet hygiene**: automatic vault lock after inactivity, clipboard auto-clearing a few
  seconds after copying a password and immediate writes so crashes lose no edits.

## Everyday use

Everything lives in a single window — search as you type, select and copy, with a built-in
password generator, light and dark themes and a switchable English and Turkish interface.
Released under the MIT License.
