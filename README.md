# One Formula, Same Face: A Reusable AI Image Recipe

[![make.fun](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/zalana28/one-formula-same-face/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/zalana28/one-formula-same-face/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

A [make.fun](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631) entry for **One Formula, Same Face** — one reusable AI image formula (at most 1000 characters) that locks a face, a style and a light across a set of images.

## The idea

One verbatim LOCK block carries face + style + light and is never paraphrased; only three slots (scene, outfit, shot) ever change. The same example character, Mara Voss, is written into three scenes to prove the lock holds, and a yes/no checklist catches likeness drift, light mismatch and palette creep before an image is accepted.

## How it works

`main.ts` (Node 22, no dependencies) writes the formula to `/output/entry.txt` — exactly, with no trailing newline — and refuses to write anything outside the 1–1000 character cap. `OUTPUT_DIR` overrides the output directory for local runs.

## Run it

```sh
node main.mjs
cat /output/entry.txt
```
