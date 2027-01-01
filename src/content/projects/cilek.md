---
title: Çilek
shortDescription: A lightweight (~310 KB) Windows desktop utility in C# that finds recently created or modified files in large directories, with parallel SSD scanning and Windows 8+ long-path renaming.
isOpenSource: false
techStack: ['C#', '.NET', WinForms]
stage: production
since: 2026
featured: false
order: 9
date: 2026-10-10
---

## What it is

Çilek is a compact Turkish-language Windows desktop utility built with C# and WinForms on
.NET Framework 4.5, so it runs on Windows 8 through Windows 11 as a single ~310 KB executable
with nothing to install. Its source code is private.

## Features

- **Date-range scanning**: lists files and folders created or modified in the last 24 hours, last
  7 days or a custom range, running in the background without freezing the window.
- **Instant in-memory filtering**: search with Turkish-accent folding (`sirket` matches
  `Şirket`), wildcards (`*.xlsx`, `rapor*`), extensions and file size bounds without rescanning.
- **Parallel SSD scanning**: optional multi-threaded directory walk (up to 8 threads) that scans
  hundreds of thousands of entries in seconds.
- **Long-path repair (`\\?\`)**: filters paths over 260 characters that older Windows Explorer
  versions refuse to touch, allowing safe single-item renaming via Win32 extended-length paths.
