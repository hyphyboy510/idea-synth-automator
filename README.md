# Idea Synth Automator

**One repo for automated idea discovery by synthesizing similar category methods, formulas, strategies, and concepts.**

Duality mirror: Takes input → Bright (new mix) + Shadow (refined unused) versions.

## Stack
- Cloudflare Workers + Workflows for durable multi-step pipelines
- Workers AI for synthesis (Llama models free tier)
- D1/KV for telemetry logs & idea history
- Stripe (or Creem) for sales: free 5 synths/day → paid unlimited

## Quick Solopreneur Steps
1. Cloudflare free account → create Worker from this template.
2. `npx wrangler deploy` (after npm install)
3. Landing page sells the '60-second idea blast from any category'.
4. Workflow executes: gather → mix → dual output → log stats → email report.

See `src/workflow.ts` for the structure.

Telemetry starts logging on every run.

## How to Get a Sale
- Free tier: 5 idea syntheses / day (Workers free limits).
- Paid: $9/mo or $29/mo unlimited + priority Workflows + custom categories.
- Structure: Checkout via Stripe → webhook triggers Workflow → delivers dual ideas + audit log email.
