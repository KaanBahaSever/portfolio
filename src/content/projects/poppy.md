---
title: Poppy
shortDescription: A radial ring of file tools that opens under the cursor while dragging a file in Windows — convert, compress, trim, crop, OCR and share without opening an app.
isOpenSource: true
repositoryUrl: https://github.com/KaanBahaSever/Poppy
liveUrl: https://kaanbahasever.github.io/Poppy/
techStack: ['C#', WPF, FFmpeg]
stage: production
since: 2026
featured: false
order: 2
date: 2026-12-15
---

## What it is

Poppy is an open-source Windows utility built in C# and WPF. Whenever you drag a file or folder
anywhere in Windows and tap a modifier key, a radial ring of actions opens right under the
cursor. Drop onto a slice and the output is written next to the original — Poppy never
overwrites source files. Try the ring interactively at
[kaanbahasever.github.io/Poppy](https://kaanbahasever.github.io/Poppy/).

## Three rings

- **Convert (`Shift`)**: turns images, video, audio, PDFs (including built-in Windows OCR on
  scans), documents, slides, spreadsheets, e-books, subtitles and archives into target formats;
  remuxes video without re-encoding whenever codecs already match.
- **Tools (`Ctrl`)**: compress, trim, crop, rotate, merge, strip EXIF/GPS metadata, edit and
  protect files directly from the drop.
- **Actions (`Alt`)**: share, pin to a temporary shelf, copy, move, copy path, open in Terminal
  or archive.

## Distribution

Poppy targets Windows 10 and Windows 11 (`x64`), bundles an LGPL build of FFmpeg so audio and
video work out of the box, ships both as a self-updating per-user installer (no administrator
rights needed) and on the Microsoft Store, and is released under GPL-3.0.
