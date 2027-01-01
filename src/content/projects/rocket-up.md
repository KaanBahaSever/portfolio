---
title: Rocket-Up — High-Power Rocket Simulation
shortDescription: A high-power rocket flight simulation that began in 2020 as a narrow Python prototype and is now being rewritten from scratch as an open-source aerodynamic simulation engine in modern C++.
isOpenSource: true
repositoryUrl: https://github.com/KaanBahaSever/Rocket-Up
techStack: ['C++']
stage: in-development
since: 2020
featured: false
order: 5
date: 2024-12-14
---

## What it is

Rocket-Up is my high-power rocket flight simulation. It is one project that has changed shape
over time, not two separate ones: it began in 2020 as a Python prototype, and I am now
rewriting it completely as a dynamic, modern C++ aerodynamic simulation engine. The new engine
is open source under the MIT License.

## From prototype to engine

The 2020 prototype was narrow and purpose-built: it was written for one job, not as a general
tool.

The rewrite starts from the other end. Instead of one fixed model, a simulation is put together
from parts: a rocket is assembled from components, it flies through the environment of a
planet, and the flight is described by parameters rather than written into the code. C++ gives
the physics loop the performance it needs, and a clean architecture keeps each part of the
physics in its own place, so it can be tested, improved or replaced without touching the rest.

## What is in the repository

Rocket-Up is a reusable **C++17** library with a command-line runner built with CMake:

- **Modular component tree**: nose cones, body tubes, transitions, fins, launch lugs, rail
  buttons, bulkheads, motor mounts, parachutes, streamers and payloads.
- **Data-driven motors**: parses RASP `.eng`, RockSim `.rse`, ThrustCurve `.csv` and `.rumotor`
  JSON files, with step, linear, spline, Akima and PCHIP thrust interpolation and ambient
  pressure correction.
- **Multi-planet environments**: Earth (1976 US Standard Atmosphere), Mars (NASA Glenn) and the
  Moon built in, plus custom JSON planets with layered or tabulated atmospheres.
- **Aerodynamics and dynamics**: Barrowman normal force and centre of pressure, Niskanen-style
  drag build-up across Mach and angle of attack, 6-DOF rigid-body or 3-DOF point-mass flight,
  wind models and selectable integrators (Euler, midpoint, Heun, RK4 and adaptive Dormand-Prince
  RK45).
- **Multi-body recovery and Monte Carlo**: separated stages and ejected payloads fly as
  independent bodies; parallel perturbed runs plot landing dispersion ellipses.
- **Hardware-in-the-loop and exports**: streams simulated barometer, IMU and GPS readings over
  serial to an external flight computer (such as [Rocket-Up-Filters](/projects/rocket-up-filters/)),
  and exports CSV, JSON, Google Earth KML, SVG schematics and interactive HTML flight reports.

## Roadmap

- Cross-platform graphical interface on top of the C++ core.
- Additional propulsion and stage models.
- Optional GPU acceleration for large Monte Carlo batches.

## Background

The simulation belongs to the same thread as my rocketry work. From 2019 to 2022 I was Vice
President of the Istanbul University Rocket and Space Club, where our team designed and built
three rockets: one low-altitude rocket (5,000 ft) and two high-altitude rockets (10,000 ft). I was
the sole author of their flight avionics firmware and of the parachute deployment control
system. The [About page](/about/#journey) tells that story, from the avionics to this
simulation.
