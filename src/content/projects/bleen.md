---
title: bleen
shortDescription: Dated, verified incremental ZIP backups of local folders and network shares onto a disk you own, with one-step point-in-time restore. Built in Go with Wails and Svelte.
isOpenSource: false
liveUrl: https://kaanbahasever.github.io/bleen/
techStack: [Go, Wails, Svelte, TypeScript]
stage: early-access
since: 2026
featured: false
order: 4
date: 2026-11-09
---

## What it is

bleen is a desktop and command-line backup tool for offices and teams that want dated, verified
backups of working folders — including Windows network shares such as `\\SERVER\Root\_proje` —
stored on a drive they own. It is currently in private beta; more at
[kaanbahasever.github.io/bleen](https://kaanbahasever.github.io/bleen/).

## How it works

- **Incremental after the first run**: takes a full snapshot the first time and records only
  changed files on subsequent runs, keeping disk usage predictable.
- **Plain ZIP archives**: backups are stored as standard, verified ZIP files you can open even
  without bleen installed, with optional password encryption.
- **One-step point-in-time restore**: restores any recorded day in one command or click, and
  restoring never requires a licence.
- **Desktop and CLI**: ships both as a desktop app built with Go, Wails v2 and Svelte and as a
  scriptable `bleenctl` command-line tool.

The source code is private; the public GitHub repository hosts the website only.
