---
title: Codex Mythica — Build Plan + Premortem
created: 2026-05-10
tags: [project, codex-mythica, xavier, python, pwa, gamified, plan, pinned]
type: project
status: in-build
---

# Codex Mythica — Xavier's 60-Stage Python Codex

> **Target user:** Xavier Tan (true beginner Python, NS-bound, NUS Quant Finance Aug 2028).
> **Pitch:** Climb 6 Codices (Hollow Spire → Mythic Archive). Master Python by Stage 60. End ready to bridge into the quant roadmap.
> **Inspirations:** Codefinity (bite-size lessons + quizzes), Genshin (Vision/Archon/element mastery), MLBB (rank ladder, role identity).
> **Reference build:** `projects/code-striker/` (Kendric, age 11, soccer/MLBB themed). Same architecture, fresh content, deeper ramp.

## Why this app exists

Xavier's quant-finance roadmap (`projects/xavier/xavier-quant-roadmap.md`) starts Phase 0 in **June 2026**. Phase 0 assumes Python 3.12 fluency. He has none today. Without a Python on-ramp he stalls in Phase 1 (probability simulation) the moment Blitzstein asks him to code a Bayes updater.

Codex Mythica is the on-ramp:
- Stages 1–40 = pure Python language fluency (true-beginner ramp)
- Stages 41–50 = numpy as "lists on steroids" + matplotlib + file I/O
- Stages 51–60 = pandas dataframes → Monte Carlo → Black-Scholes mini → portfolio simulation
- **By Stage 60, he opens Blitzstein Ch 1 and can already simulate a coin-flip experiment without help.**

## Curriculum architecture (60 stages, 6 Codices)

| Codex | Stages | Theme | Coach (original archetype, no IP) | Concepts |
|-------|--------|-------|-----------------------------------|----------|
| I — Hollow Spire (Bronze) | 1–10 | First spark | Acolyte Vey | print, comments, variables, types, input, basic operators |
| II — Iron Citadel (Silver) | 11–20 | Walls of logic | Sentinel Maral | strings, f-strings, conditionals, comparison/logic ops |
| III — Gilded Vault (Gold) | 21–30 | Hoarding patterns | Loop Magus Therion | lists, list ops, for/while, range, nested loops |
| IV — Crystal Sanctum (Platinum) | 31–40 | Architecture | Architect Selene | functions, scope, dicts, sets, error handling, modules |
| V — Astral Bastion (Diamond) | 41–50 | Numerical mastery | Astral Sage Numa | file I/O, JSON, **numpy arrays**, vectorized ops, matplotlib |
| VI — Mythic Archive (Mythic) | 51–60 | Quant on-ramp | Mythic Oracle Eira | **pandas**, dataframes, **Monte Carlo**, gradient descent intro, **Black-Scholes mini-pricer**, **portfolio sim** |

**Stage cadence:** ≤8 min per stage. Each stage = concept (40-80 words) + code sample (5-15 lines) + 3 quiz Qs (1 correct, 2 plausible distractors). Pass 2/3 → unlock next. Stars 1/2/3 by score. XP 50 + 25/star.

**Boss-trial cinematics:** Stages 10 / 20 / 30 / 40 / 50 / 60 — division-complete moments. Coach changes (novelty hook). At Stage 60: "Mythica Trial" — synthesis stage that pulls forward concepts.

**Avatar picker (first launch):** Mage 🔮 / Sentinel 🛡 / Oracle 👁 — cosmetic only, persists `cm_avatar`. Avoids any direct Genshin/MLBB character likeness.

## Stack (mirrors Code Striker — proven 2026-05-10)

| Layer | Choice |
|-------|--------|
| App shape | Single static HTML PWA |
| Build | `build/_shell.html` (UI/styles/JS) + `build/_curriculum.js` (60 stages) → merge → `public/index.html` |
| Hosting | Vercel `@vercel/static` |
| PWA | manifest.json + sw.js (cache `codex-mythica-v1.0.0`) + icon-192/512 + apple-touch-icon |
| State | localStorage prefix `cm_*` (separate from `cs_*` Code Striker, `kpq_*` Kendric v1) |
| Repo | github.com/discman24/codex-mythica (public, new) |
| Domain | codex-mythica.vercel.app (default Vercel alias) |
| Author rule | discman24@gmail.com (Vercel Hobby plan rule, lesson 2026-04-30) |

## Workplan (parallel where safe)

1. ✅ Project scaffold + this PLAN.md
2. ⏳ Fork shell — Code Striker → Codex Mythica (theme/copy/branding/avatars)
3. ⏳ Curriculum — 60 stages, true-beginner → quant. **Subagent-parallelized 6 division writers + 1 reviewer.**
4. ⏳ Quiz verification — exec every executable Q in Python 3.12 sandbox
5. ⏳ Merge + PWA assets + vercel.json
6. ⏳ GitHub repo + push (author=discman24)
7. ⏳ Vercel deploy + poll READY
8. ⏳ Caveman simulator walkthrough test
9. ⏳ Handoff + memory update

## Premortem — what kills this build

Run before execution. Mitigation column is non-negotiable.

| # | Kill mode | Probability | Mitigation (committed) |
|---|-----------|-------------|------------------------|
| 1 | **Quant tilt overwhelms beginner** at Stage 41 — numpy lands too hard after Stage 40 functions | HIGH | Stage 41 concept = "numpy is lists with superpowers" — bridges by analogy. First numpy stage uses only `np.array([1,2,3]) * 2`. Ramp 41→50 mirrors 1→10 ramp. |
| 2 | **Quiz answer bugs** (Code Striker shipped 1/180 — modulo `13%5`) | HIGH | Reviewer subagent execs every executable code+quiz combo against real Python 3.12. Target 0/180. |
| 3 | **Pyodide/in-browser exec creep** — temptation to add live code runner for Stages 51-60 (pandas) | MED | OUT OF SCOPE for v1. Pandas/numpy stages SHOW code + expected output, quiz tests UNDERSTANDING. Same pattern as Code Striker. Pyodide adds 10MB+ payload — kills PWA install UX. |
| 4 | **Cinematic fatigue** — Xavier loses interest at Stage 22 | MED | 6 division-complete cinematics (10/20/30/40/50/60) + coach swap each division (novelty). Stars + XP economy. ≤8 min/stage cap. |
| 5 | **Genshin/MLBB IP collision** — using "Venti", "Nahida", "Saber" etc. | MED | Original archetypes only (Acolyte Vey / Sentinel Maral / Loop Magus Therion / Architect Selene / Astral Sage Numa / Mythic Oracle Eira). Visual style only — color palette + sigil/crystal iconography, **zero copyrighted asset references**. |
| 6 | **PWA cache stale on Xavier's iPhone** after he installs and we ship a fix | MED | Bump `CACHE = 'codex-mythica-vX.Y.Z'` in sw.js on EVERY content push. Documented in handoff. |
| 7 | **Stage 30→31 ramp gap** — beginner Python (loops) → functions+files+modules in 10 stages | MED | Stage 30 = synthesis boss ("number-guesser using everything so far"). Stage 31 framing: "functions = named loops you can reuse". Stage 38 = synthesis ("dictionary inventory tracker"). |
| 8 | **Distractor triviality** — wrong answers obvious by elimination | MED | Reviewer agent flags trivially-wrong distractors. Examples: `print(2+2)` → distractors must be `5`/`"4"`/`Error`, not `banana`/`undefined`/`null`. |
| 9 | **localStorage collision** if Xavier installs both Code Striker + Codex Mythica | LOW | Prefix `cm_*` (Code Striker `cs_*`, Kendric v1 `kpq_*`). Verified separate. |
| 10 | **Vercel Hobby author rejection** | LOW | Git config locked to discman24@gmail.com before first commit. Lesson 2026-04-30 captured. |
| 11 | **Single-session quality drop on Stage 50+** — fatigue on later content | MED | Subagent-parallelized — 6 division writers run concurrent, 1 reviewer pass. Each subagent sees only its 10 stages + premortem context, fresh attention. |
| 12 | **Sandbox push >30KB hitting GitHub blob output cap** | LOW | Files written via Write tool not bash. If ever blocked, fallback = Eric runs `git push` from Mac terminal (lesson `large_file_push_strategy`). |
| 13 | **First Vercel deploy stuck >5min** | LOW | Poll `state=READY`. If >5min stuck, ask Eric to re-trigger from dashboard (lesson `vercel_deploy_confirm`). |
| 14 | **Black-Scholes / Monte Carlo over Xavier's head at Stage 56-58** | MED | Frame these as story-mode: "you've seen `np.random.normal()` — that's a coin flip with a bell-curve face. Now we use it to simulate 10,000 stock paths." Code 8 lines max. Quiz tests intuition not derivation. |

## Premortem verdict

Build is viable. **Critical mitigations to enforce, no exceptions:**

1. **Subagent split** — 6 division-content agents run in parallel + 1 reviewer agent verifies all 180 quizzes against Python 3.12 in sandbox.
2. **Concept-first quant intro** at Stage 41 — every new lib introduced via analogy to known concept, not syntax dump.
3. **Original archetypes only** — no Genshin/MLBB IP names anywhere in copy, assets, or coach dialogue.
4. **Cache bump discipline** — sw.js CACHE bumped every push.
5. **No live Python exec in browser** — out of scope for v1.

## Handoffs

- [[projects/codex-mythica/HANDOFF-2026-05-11|Codex Mythica — Build Handoff (2026-05-11)]] — post-build handoff after Phase A.2 ship.

## Handoff plan (Eric reviews tonight)

When Eric returns:
- App live at https://codex-mythica.vercel.app
- iOS install: Open in Safari → Share → Add to Home Screen
- All 60 stages playable, sequential unlock
- Walkthrough screenshots in `_assets/walkthrough-2026-05-10/`
- HANDOFF-2026-05-10.md with deploy URLs, Vercel project ID, repo URL, lessons, known issues
- Auto-memory `project_codex-mythica.md` saved

---
*Build by Keifer-as-IDE. Pattern: clone Code Striker → reskin → rewrite curriculum → ship.*
*Last updated: 2026-05-10*
