---
title: "Why Composite AI Leaderboards Mislead: Evidence From 40 Isolated Benchmarks"
description: "A single average hides harness-model inversions, 50x–150x cost collapse along Pareto frontiers, and commercial video splits. Real 2026 data and engineering rules."
lang: en
urlSlug: protocol-isolated-benchmarks
translationKey: protocol-isolated-benchmarks
publishedAt: 2026-12-26
category: systems
draft: false
---

Every few weeks a new model takes #1 on a composite AI leaderboard, and every few weeks engineering teams discover that swapping it into production either stalls inside their coding agent, triples per-task API spend, or produces worse commercial video than a cheaper model sitting several spots lower.

The failure is structural, not accidental. By "composite leaderboard," I mean any ranking that averages scores across mismatched evaluation protocols, different agent harnesses, or unrelated task domains—distinct from a fixed-protocol multi-task suite where every candidate runs the exact same tasks under controlled conditions. When a single number blends model weights, scaffold behavior, and domain mix while ignoring unit cost, it hides the exact variables engineering teams actually have to choose.

To stop making model and harness decisions off incomparable screenshots, I built and maintain [BenchAtlas](https://bench.lewiszhou.dev/), an index of 40 protocol-isolated benchmarks across eight engineering domains (`model`, `framework`, `compound` stack, and `mixed` scopes kept strictly separate). Looking closely at the December 2026 data reveals three patterns that composite averages routinely erase.

*Data note: inline numbers below reflect the snapshots audited on December 26, 2026 (with each board's exact snapshot date noted). Embedded live SVG cards show display-rounded Top-3 figures served directly from the edge and will update automatically as new runs land.*

## 1. Harness matters as much as model—and rankings invert across models

Teams often treat coding agent CLIs as thin wrappers around a model API: pick the strongest model first, then plug it into whichever terminal harness the team already uses. Controlled-model evaluations from [Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents) (2026-12-24 snapshot) show how badly that assumption breaks.

In two separate framework-isolated boards, Artificial Analysis ran 15 CLI coding harnesses through the exact same fixed-protocol suite (AA Coding Agent Index v2.1: 322 tasks × 3 runs across FrontierCode-AA 2.0, SWE-Atlas-QnA-AA, and Terminal-Bench 4.1) while locking the underlying model—first to OpenAI's GPT-6 Luna (Max), then to open-weight GLM-5.3-Flash (Max). Note that a few harnesses moved minor CLI patch versions between the two runs, while the model weights and task protocol were held strictly constant within each board.

| Harness | GPT-6 Luna (Rank / Score / Cost) | GLM-5.3-Flash (Rank / Score / Cost) | Rank shift |
| --- | --- | --- | --- |
| Codex | #1 · 25.89% · $0.19 | #15 · 27.78% · $0.59 | -14 (#1 → #15) |
| Claude Code | #6 · 22.22% · $0.18 | #1 · 38.95% · $0.58 | +5 (#6 → #1) |
| OpenCode | #5 · 22.87% · $0.16 | #2 · 38.53% · $0.60 | +3 |
| `mini-swe-agent` | #2 · 25.05% · $0.16 | #3 · 37.89% · $0.65 | -1 |
| Pi | #9 · 21.21% · $0.11 | #14 · 29.84% · $0.41 | -5 |
| ZCode | #12 · 21.10% · $0.98 | #7 · 36.82% · $0.55 | +5 |
| Qwen Code | #15 · 17.15% · $0.17 | #12 · 34.75% · $0.54 | +3 |

Two facts stand out immediately:

1. **Same weights, wide spread.** On identical GPT-6 Luna weights, swapping the harness moves the pass rate by **8.74 percentage points** (25.89% for Codex vs 17.15% for Qwen Code, a 51.0% relative lift) and swings cost per task by **8.9×** ($0.11 for Pi vs $0.98 for ZCode, alongside average runtimes from 18.9 to 75.7 minutes). On identical GLM-5.3-Flash weights, the harness spread widens to **11.17 points** (38.95% vs 27.78%), with cost spanning **2.4×** ($0.38 for #8 Mistral Vibe vs $0.91 for #9 Devin CLI).
2. **Harness rankings do not transfer across model families.** Codex leads all 15 harnesses on GPT-6 Luna, then drops to dead last (#15) on GLM-5.3-Flash. Claude Code does the opposite, climbing from #6 on GPT-6 Luna to #1 on GLM-5.3-Flash. Across both boards, only `mini-swe-agent` stays in the top three (#2 and #3).

<a href="https://bench.lewiszhou.dev/benchmarks/aa-coding-harness-gpt-6-luna/"><img src="https://bench.lewiszhou.dev/badge/benchmark/aa-coding-harness-gpt-6-luna/top3.svg?theme=light" alt="Live Top 3 AA Coding Agent Harnesses on fixed GPT-6 Luna from BenchAtlas" width="420" height="154" loading="lazy" decoding="async" /></a>

<a href="https://bench.lewiszhou.dev/benchmarks/aa-coding-harness-glm-5-3-flash/"><img src="https://bench.lewiszhou.dev/badge/benchmark/aa-coding-harness-glm-5-3-flash/top3.svg?theme=light" alt="Live Top 3 AA Coding Agent Harnesses on fixed GLM-5.3-Flash from BenchAtlas" width="420" height="154" loading="lazy" decoding="async" /></a>

In practice, model and harness are not separable variables—prompt structure, tool-call recovery, compaction behavior, and shell loops co-adapt to specific model families. If a leaderboard reports a model score without locking or naming the harness, or if a team picks a harness from one model's benchmark and runs it on another, it is making a bet on an unmeasured interaction term. (The full [Claude Code vs Codex breakdown](https://bench.lewiszhou.dev/compare/claude-code-vs-codex/) tracks every shared board side by side.)

## 2. The real cost-collapse curve—and why picking #1 is often strictly dominated

A second blind spot in static leaderboards is the slope of cost collapse. Measuring cost decay honestly requires strict date hygiene first: if a benchmark backfills historical release dates onto one import day or lacks multi-month coverage, time-series charts manufacture fake cliffs. Out of 40 boards in BenchAtlas, [Trends](https://bench.lewiszhou.dev/trends/) excludes 25 (13 single-snapshot, 10 sparse coverage, 2 narrow span; zero bulk-concentration pass-through) and plots only the 15 boards with clean multi-month model release timelines.

Across those clean timelines—indexed by **model release date** (not evaluation date)—the cost to reach a fixed capability bar fell by one to two orders of magnitude inside 2026:

| Benchmark (pricing unit) | Threshold | Earliest priced → cheapest later (by release date) | Cost drop |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 (`$/trial`, 2026-12-26) | ≥ 50% | 2026-07-24 Claude Code + Opus 5 (53.33%, $18.44) → 2026-12-14 Claude Code + DeepSeek V4.1 Flash 1214 (56.97%, $0.21) | 87.8× cheaper (~4.7 mo) |
| ARC-AGI-2 (`$/1M`, 2026-12-04) | ≥ 60% | 2026-02-04 Claude Opus 4.6 (69.17%, $10.00) → 2026-10-17 DeepSeek V4.1 Flash 1017 (78.06%, $0.065) | 153.8× cheaper (~8.4 mo) |
| SWE-bench Verified (`$/1M`, 2026-12-26) | ≥ 80% | 2026-04-16 Claude Opus 4.7 (82.0%, $10.00) → 2026-07-31 DeepSeek-V4-Flash (88.8%, $0.1125) | 88.9× cheaper (~3.5 mo) |

The unit distinction matters. Blended token list prices (`$/1M`) on [ARC-AGI-2](https://arcprize.org/leaderboard) (153.8× at ≥ 60%, 69.2× at ≥ 70%) and SWE-bench Verified (88.9× at ≥ 80%, 49.7× at ≥ 95% before the board saturated near 97.0% in August 2026) tell only half the story because they ignore reasoning-token verbosity and agent retry loops. [Terminal-Bench 4.1](https://www.tbench.ai/?version=4.1) measures **real end-to-end dollars per trial**. Its SOTA climbed from 2.73% (2026-02-19, $11.06/trial) to 71.21% (2026-11-17, $6.02/trial), while the cost to clear 50% collapsed **87.8×** in under five months ($18.44 to $0.21/trial, with a +3.64-point gain) and clearing 60% fell **9.3×** in ten weeks ($9.90 to $1.06/trial).

Once you plot both score and real spend, blindly picking rank #1—or assuming rank #2 is the obvious runner-up—frequently loses to Pareto-optimal selection on [Finder](https://bench.lewiszhou.dev/finder/):

- **Terminal-Bench 4.1** (60 priced stacks, only 8 Pareto-optimal, 2026-12-26): #1 GitHub Copilot + Copilot Fusion scores 71.21% ± 2.9% at $6.02/trial. #2 Claude Code + Claude Opus 5.6 scores 70.30% ± 2.3% at $11.27/trial—statistically tied within 330-trial sampling noise yet **strictly dominated** at 1.87× the cost. Further down the frontier, #3 Claude Code + Claude Sonnet 5.6 delivers 69.39% at $5.06/trial (2.23× cheaper than Opus 5.6), #10 Codex + GPT-6.2 Sol hits 61.52% at $1.06/trial (5.7× cheaper than #1), and #17 Claude Code + DeepSeek V4.1 Flash 1214 delivers **80.0% of #1's pass rate (56.97%) at 28.7× lower trial cost ($0.21)**.
- **AA Coding Agent Index v2.1** (44 priced stacks, 7 Pareto-optimal, 2026-12-24): #1 Perplexity CLI + Carbon + Opus 5.5 Critic (60.22%, $10.92/task) beats #2 GitHub Copilot + Copilot Fusion (60.14%, $4.13/task) by just 0.08 points while costing **2.64× more**. Even inside the same Claude Code harness, Sonnet 5.6 (57.29%, $3.93/task) trims 2.78× off Opus 5.6 (59.80%, $10.92/task).

<a href="https://bench.lewiszhou.dev/benchmarks/terminal-bench-4-1/"><img src="https://bench.lewiszhou.dev/badge/benchmark/terminal-bench-4-1/top3.svg?theme=light" alt="Live Top 3 Terminal-Bench 4.1 compound stacks from BenchAtlas" width="420" height="154" loading="lazy" decoding="async" /></a>

## 3. Commercial video production diverges from generic blind arenas

Video generation exposes a third flaw in composite averages: **vertical domain inversion**. Global blind arenas (LMArena Video, AA Video Arena v2.1) score open-ended aesthetic prompts without commercial deliverables or per-second pricing, and their latest public snapshots (2026-11-29) trail fast-moving domestic production arenas (2026-12-23) by 24 days—before several late-2026 releases even entered voting.

Even more telling is what happens **on the exact same snapshot date (2026-12-23)** inside [OiiOii Video Arena](https://www.oiioii.ai/arena) (which isolates E-Commerce, Short Drama, and Brand Ads alongside CNY/s list prices, with up to 740 votes per model overall and up to 234 / 204 / 115 per vertical) and LibTV's creator blind arena (6,129 total votes):

| Model (list price) | OiiOii E-Commerce | OiiOii Short Drama | LibTV Creator Blind |
| --- | --- | --- | --- |
| HappyWan (¥0.60/s) | #1 · 1294.21 (±54) | #3 · 1169.09 (±51) | #3* · 1084.1 (±25) |
| Seedance 2.6 (¥1.64/s) | #2 · 1206.70 (±53) | #1 · 1283.37 (±61) | #2 · 1095.9 (±23) |
| Seedance 2.5 (¥1.51/s) | #4 · 1160.13 (±52) | #2 · 1243.51 (±57) | #4 · 1079.5 (±25) |
| Kling 4.5 Preview (¥1.00/s) | #7 · 1038.31 (±79) | not ranked | #1 · 1111.4 (±36) |

*\*LibTV evaluates HappyWan Prime rather than base HappyWan; Kling 4.5 Preview has 83 E-Commerce votes (±79), so its gap there carries wider uncertainty.*

Look at the two commercial realities that an "Overall" score hides (see the full [OiiOii Video Arena](https://bench.lewiszhou.dev/benchmarks/oiioii-video-arena/) breakdown):

- **E-Commerce vs Short Drama is a clean, non-overlapping reversal.** In OiiOii Overall, Seedance 2.6 ranks #1 (1211.68 Elo, ¥1.64/s) ahead of HappyWan (1189.61, ¥0.60/s). Split by vertical, however, **E-Commerce** flips completely: HappyWan jumps to #1 (1294.21, 82.9% win rate), beating Seedance 2.6 (1206.70, 74.6%) by **+87.51 Elo at 2.73× lower per-second cost**. Seedance 2.6 drops off the E-Commerce Pareto frontier altogether. Yet in **Short Drama**, Seedance 2.6 (1283.37 ± 61) beats HappyWan (1169.09 ± 51) by **+114.28 Elo**—completely outside overlapping confidence intervals—with Seedance 2.5 (1243.51) also ahead at #2.
- **Creator preference still differs from product-shot conversion.** On LibTV, Kling 4.5 Preview sits at #1 (1111.4 ± 36) and #2 Seedance 2.6 sits at 1095.9 ± 23—statistically close enough that their confidence intervals overlap, and in OiiOii Brand Ads (1214.59 ± 69 vs 1186.64 ± 74) top ranks overlap too. Relying on a single overall board tells an e-commerce team to pay 2.73× more per second for a model that loses on product demos, while telling a short-drama studio to buy a cheaper model that lags by over 100 Elo on narrative continuity.

<a href="https://bench.lewiszhou.dev/benchmarks/oiioii-video-ecommerce/"><img src="https://bench.lewiszhou.dev/badge/benchmark/oiioii-video-ecommerce/top3.svg?theme=light" alt="Live Top 3 OiiOii Video E-Commerce Arena from BenchAtlas" width="420" height="154" loading="lazy" decoding="async" /></a>

## 4. Treat benchmarks as versioned references, not frozen screenshots

When harness rankings invert across models and the cost of a 50% coding pass rate drops 87.8× in under five months, pasting a static table into an architecture doc or slide deck guarantees stale advice within a quarter.

In my own workflow, I stopped quoting frozen screenshots and moved evaluation lookups into three lightweight habits:

1. **Pull live protocol-isolated data directly inside coding agents.** Instead of searching blogs mid-implementation, connect an MCP client to a structured benchmark source—for example, adding BenchAtlas's no-key HTTP endpoint to Claude Code takes one command:

```bash
claude mcp add --transport http benchatlas https://bench.lewiszhou.dev/mcp
```

2. **Watch drift passively instead of checking social feeds.** Subscribing to per-benchmark RSS/JSON feeds on [BenchAtlas Alerts](https://bench.lewiszhou.dev/alerts/) notifies you only when a board you actually care about shifts rank, rather than turning every model launch into noise.
3. **Use live edge-rendered embeds in internal ADRs.** The four Top-3 cards embedded in this article come from live SVG endpoints (documented in the [BenchAtlas API docs](https://bench.lewiszhou.dev/api-docs/)), so any reader opening this post months later sees both the historical snapshot analyzed in prose and the current frontier at a glance.

## Boundaries and three reusable rules

Public benchmarks have hard limits that are worth stating plainly:

- **Narrowing, not sign-off.** Protocol-isolated boards tell you which 2–3 models or stacks deserve testing; they never replace a 30-to-50-case private regression suite drawn from your own repositories, prompts, or product catalog.
- **List price ≠ production bill.** Prompt caching hit rates, tool-call retry policies, rate-limit fallbacks, and latency SLAs can shift effective unit cost significantly away from both `$/1M` list prices and benchmark `$/trial` averages.
- **Snapshot lag and sample noise.** Curators update on different cadences (2026-11-29 global video arenas vs 2026-12-23 commercial arenas), and sub-boards with smaller vote counts (83 votes on Kling 4.5 Preview E-Commerce) carry wide error bars that should be read as directional signals rather than settled ranks.

Even within those boundaries, three practical rules hold up consistently across all 40 boards:

1. **Never compare models across mismatched harnesses, or extrapolate a harness's rank to a new model family without re-testing.**
2. **Select along the Pareto frontier in real execution units (`$/trial`, `$/task`, `¥/s`), not blindly from rank #1.**
3. **Isolate evaluation by commercial vertical and replace static benchmark screenshots with versioned references.**

One open question remains as we move into 2027: now that multi-model router stacks (like Copilot Fusion and Carbon + Opus 5.5 Critic) and aggressive prompt caching are becoming default inside coding agents, how can public benchmarks standardize effective wall-clock cost per merged change without requiring vendors to expose proprietary routing internals?
