---
title: MathRix
shortDescription: An open-source, local, deterministic, GPU-accelerated mathematics workstation written in Rust with a GPUI interface — built for humans and ready for AI agents.
isOpenSource: true
repositoryUrl: https://github.com/KaanBahaSever/MathRix
techStack: [Rust, GPUI, wgpu, FLINT]
stage: in-development
since: 2026
featured: true
order: 6
date: 2026-12-22
---

## What it is

MathRix is a cross-platform (Windows, macOS and Linux) mathematics workstation written in Rust
with a GPU-accelerated [GPUI](https://github.com/zed-industries/zed/tree/main/crates/gpui)
interface. It brings the approachable worksheet style of classic desktop math tools into a
modern symbolic and numerical engine, with both English and Turkish interfaces.

The project evolved from earlier C++ and C# library experiments into a standalone Rust
workstation. It is currently in active pre-alpha development.

## Core ideas

- **Exact results beside guaranteed decimals**: expressions produce both their exact symbolic
  form (such as `2 + 2√2`) and arbitrary-precision decimal approximations whose every printed
  digit is proven by ball arithmetic.
- **Honest step-by-step work**: pedagogical steps come from a traceable rewrite engine; when no
  elementary step exists, MathRix marks the result as verified instead of inventing fake steps.
- **Three-valued verification**: checks return `proven`, `refuted` (with a counterexample) or
  `unknown` — numerical spot-checks never masquerade as proofs.
- **A worksheet that never freezes**: symbolic work runs inside an isolated worker process over
  local IPC, so cancelling a runaway expression kills the computation immediately.
- **Undergraduate curriculum coverage**: designed around 34 undergraduate mathematics courses,
  from analysis and topology to cryptography and coding theory, aligned with
  [Açık Matematik](/projects/acik-matematik/).

## Architecture

One `mathrix` binary serves four roles: the GPUI desktop workstation (`wgpu` plotting and math
layout), the isolated symbolic worker process, a command-line interface and a JSON-RPC 2.0 MCP
server. There is no embedded LLM, cloud account or telemetry — external AI agents can call
MathRix locally as a deterministic mathematical verifier.

Core symbolic representation, parsing, simplification, calculus and solvers live in Rust, while
heavy number-theoretic and arbitrary-precision paths load FLINT 3 (Arb and Calcium), GMP and
MPFR at run time inside the worker.
