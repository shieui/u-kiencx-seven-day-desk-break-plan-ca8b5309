// Seven-Day Desk-Break Plan — make.fun entry
// u-kiencx-seven-day-desk-break-plan-ca8b5309
// Writes one short seven-day desk-break plan to /output/entry.txt.
// Pure Node stdlib, no network, no randomness: the output is identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = `Seven-Day Desk-Break Plan — 5 min a day, no equipment. Move slowly; stop if it hurts.

Day 1 · 10:00 Neck & shoulders: chin tucks x10 (hold 3s). Shoulder rolls x10 each way. Neck half-circles x5 each way. Arms overhead 10s.
Day 2 · 11:00 Eyes: 20-20-20 — look 20 ft away 20s, x3. Slow blinks x10. Look left/right/up/down 5s each, x2.
Day 3 · 13:30 Posture: sit tall, squeeze shoulder blades x10 (hold 5s). Seated twist 15s each side. Calf raises x10.
Day 4 · 15:00 Back & chest: arm circles x10 each way. Shoulder shrugs x10 (hold 3s). Side bends 10s each side. Hands clasped behind back, lift gently, 10s.
Day 5 · 10:30 Breathing reset: box breathing x4 (in 4, hold 4, out 4, hold 4). Shoulder rolls x10. Neck stretch 15s each side.
Day 6 · 14:00 Legs & hips: seated march x20. Ankle circles x10 each way. Hip circles x5 each way. Sit-to-stand x5.
Day 7 · 16:00 Full reset: best move from each day, 30s each. End with 4 slow breaths (in 4s, out 6s). Repeat your best day twice next week.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");
console.log(`Wrote /output/entry.txt (${PLAN.length} characters)`);
