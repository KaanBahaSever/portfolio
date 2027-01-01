---
title: Rocket-Up-Filters
shortDescription: Header-only C++11 state estimation and flight-event detection for rocket flight computers — a 3-state Kalman altitude filter with zero heap allocations and no STL dependency.
isOpenSource: true
repositoryUrl: https://github.com/KaanBahaSever/Rocket-Up-Filters
techStack: ['C++', CMake]
stage: production
since: 2026
featured: false
order: 6
date: 2026-10-07
---

## What it is

Rocket-Up-Filters is the flight-software companion to the [Rocket-Up](/projects/rocket-up/)
simulator. It is a single-header **C++11** library with zero heap allocations and no STL
dependency, so the exact same code runs on embedded boards (Arduino AVR, ESP32, Teensy, RP2040,
STM32) and on a desktop PC for replay testing.

## Components

- **3-state Kalman filter (`AltitudeKalman`)**: fuses barometer altitude and axial accelerometer
  readings to estimate altitude, vertical velocity and vertical acceleration using scalar updates
  (no matrix inversion), exposing per-state uncertainty and normalised innovation for glitch
  rejection.
- **Flight-event state machine (`FlightDetector`)**: tracks `Pad → Boost → Coast → Drogue →
  Main → Landed` with lock-outs against false triggers and supports asynchronous sensor rates
  (for example a 200 Hz IMU alongside a 50 Hz barometer).
- **Hardware-in-the-loop testable**: includes a complete BMP280 + MPU6050 Arduino flight
  computer sketch and tests directly against simulated sensor streams from Rocket-Up before
  connecting real igniters.
