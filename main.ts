// One Formula, Same Face — entry program (make.fun, Node 22).
//
// Writes one reusable AI image formula to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 1000 characters, not only whitespace, so
// the formula is written exactly, with no trailing newline.
//
// Design of the formula itself, since density is the whole game here:
// one LOCK block carries all three things that must not drift — face
// (named character, age, face shape, brows, one asymmetric marker: the
// mole, haircut, eye colour), style (medium, texture, three-colour
// palette) and light (direction, rim, shadow quality). The instruction
// "paste verbatim, never paraphrase" is the actual mechanism: models
// drift when the human rewords, so the lock is treated as code, not
// prose. Everything variable is quarantined into three slots (scene,
// outfit, shot), and the three example scenes prove the lock survives a
// bookshop, a night market and dawn outdoors. The checklist is phrased
// as yes/no questions a reader can run in seconds, each mapped to one
// failure mode: likeness drift, light mismatch, palette creep, medium
// drift, anatomy. The closing rule — regenerate, never edit the lock to
// excuse drift — is what makes the formula reusable by a stranger.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `ONE FORMULA, SAME FACE
LOCK (paste verbatim, never paraphrase): "Mara Voss, 34, oval face, straight brows, mole on her left cheek, chin-length black bob, blunt fringe, amber eyes; matte gouache illustration, paper grain, teal-rust-cream palette; soft window light from camera-left, warm rim on hair, gentle shadows."
TEMPLATE: [LOCK] + [SCENE] + [OUTFIT] + [SHOT: close/medium/wide], identical face, reference image attached, fixed seed, high face weight. Negative: different person, photo, 3D, neon, harsh flash.
SCENES (only scene/outfit/shot change): 1) Mara shelving books, rainy bookshop, mustard cardigan, medium. 2) Mara eating noodles, night market, denim jacket, close-up. 3) Mara fixing a bicycle at dawn, rust overalls, wide.
CHECK: mole/brows/fringe match? bob length same? light camera-left, warm rim? palette held, no neon creep? gouache grain, no photo drift? eyes/hands clean? Any "no" = regenerate; never edit the LOCK to excuse drift.`;

const CAP = 1000;
const chars = [...ENTRY].length;

if (chars < 1 || chars > CAP) {
  throw new Error(`entry is ${chars} characters, outside the 1-${CAP} cap`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars}/${CAP} chars to ${join(outDir, "entry.txt")}`);
