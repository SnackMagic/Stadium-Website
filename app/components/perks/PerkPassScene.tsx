"use client";

/* /ways-to-engage/perks hero visual — "Perk Pass checkout + unlocks" (Figma
   n9SjmDjzB1PeZAYJ5w43fr 7868:8679, cluster 530 × 378). Remotion composition:
   every element is a pure function of the current frame, so the Player can
   play, pause and seek it.

   STAGE UNITS. Authored on a fixed 530 × 378 stage (the graphic cluster of the
   approved Figma frame: pass card at 0,20 · 350 × 358, unlocks card at 342,0 ·
   188 × 308) and scaled by the Player like an image — bare numbers below are
   stage units, NOT CSS px (the one place the rem-only rule does not apply, see
   design.md). Colours and fonts come from tokens.

   TIMELINE (30 fps)
     0 – 96    INTRO: pass card springs in, the three pass rows follow, the
               6-month row gets selected, the leftover balance counts up to
               38 pts, the button pops, then the unlocks card lands and its
               three deals fade in. Frame 96 = the Figma frame (also the
               prefers-reduced-motion still).
     96 – 396  LOOP (300 frames), every moving value starts and ends at its rest
               pose: the selection hops to 12 months and back ("any of the
               three"), ADD PASS is pressed, the unlocks card lifts and its
               deals light up one after another. Both cards float on slow
               whole-cycle sines underneath. */

import { Easing, interpolate, spring, useCurrentFrame } from "remotion";

export const STAGE_W = 530;
export const STAGE_H = 378;
export const FPS = 30;
export const INTRO = 96;
const LOOP = 300;
export const DURATION = INTRO + LOOP;

/* ───────────── motion helpers ───────────── */

const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const IN_OUT = Easing.inOut(Easing.cubic);
const LINEAR = (x: number) => x;

const seg = (f: number, from: number, to: number, easing: (t: number) => number = OUT) =>
  interpolate(f, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

const pop = (f: number, delay: number) =>
  spring({ frame: f - delay, fps: FPS, config: { damping: 15, stiffness: 150, mass: 0.7 } });

/** Rises a→b, holds, falls c→d. */
const win = (t: number, a: number, b: number, c: number, d: number) =>
  seg(t, a, b, IN_OUT) - seg(t, c, d, IN_OUT);

/** Idle float: whole-number cycles over the loop, ramped in during the intro. */
const bob = (f: number, cycles: number, amp: number) =>
  seg(f, 56, INTRO, LINEAR) * Math.sin((2 * Math.PI * cycles * (f - INTRO)) / LOOP) * amp;

const mix = (a: string, b: string, p: number) =>
  `color-mix(in srgb, var(${a}) ${Math.round(p * 100)}%, var(${b}))`;

const SHADOW = (lift: number) =>
  `0 ${12 + 6 * lift}px ${32 + 8 * lift}px 0 rgba(0,0,0,${0.3 + 0.08 * lift})`;

/* ───────────── content (Figma values) ───────────── */

const ROWS = [
  { title: "3 months", note: "Covered by your points", y: 49 },
  { title: "6 months", note: "Best fit · covered by your points", y: 131 },
  { title: "12 months", note: "Points + pay the rest", y: 213 },
] as const;

const DEALS = [
  { title: "Hotels", note: "Up to 50% off", dot: "bg-accent-water", y: 104, h: 56, pad: 0 },
  { title: "Oil change", note: "$20 off", dot: "bg-accent-lime", y: 160, h: 71, pad: 15 },
  { title: "Pet insurance", note: "Up to 30% off", dot: "bg-accent-punch", y: 231, h: 57, pad: 15 },
] as const;

const abs = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({
  position: "absolute",
  left: x,
  top: y,
  width: w,
  height: h,
});

const LABEL =
  "font-sans font-bold uppercase leading-none text-hero-muted whitespace-nowrap";

export function PerkPassScene() {
  const f = useCurrentFrame();
  const t = Math.max(0, f - INTRO);

  /* selection: row 1 (6 months) selected at rest; the loop hops to row 2 and back */
  const hop = win(t, 20, 36, 72, 88);
  const sel = [
    0,
    seg(f, 40, 54) * (1 - hop),
    hop,
  ];

  /* leftover points count-up */
  const pts = Math.round(seg(f, 26, 70) * 38);

  /* pass card */
  const pPass = pop(f, 0);
  const passLift = win(t, 118, 126, 150, 160) * 0; // pass card itself stays level
  const press = win(t, 104, 110, 114, 122);
  const passStyle: React.CSSProperties = {
    ...abs(0, 20, 350, 358),
    opacity: seg(f, 0, 8, LINEAR),
    transform: `translateY(${(1 - pPass) * 28 + bob(f, 2, 2.5)}px) scale(${0.94 + 0.06 * pPass})`,
    boxShadow: SHADOW(passLift),
  };

  /* unlocks card */
  const pUn = pop(f, 24);
  const unLift = win(t, 124, 136, 226, 240);
  const unStyle: React.CSSProperties = {
    ...abs(342, 0, 188, 308),
    opacity: seg(f, 24, 32, LINEAR),
    transform: `translateY(${(1 - pUn) * 28 - unLift * 5 + bob(f, 3, 3)}px) scale(${0.94 + 0.06 * pUn})`,
    boxShadow: SHADOW(unLift),
  };

  return (
    <div style={{ position: "relative", width: STAGE_W, height: STAGE_H }}>
      {/* ───────── pass card ───────── */}
      <div className="rounded-[20px] bg-white" style={passStyle}>
        <p className={`${LABEL} tracking-[0.1em]`} style={{ ...abs(20, 22), fontSize: 10 }}>
          Add a Perk Pass
        </p>
        <span
          className="flex items-center justify-center rounded-full bg-canvas-green font-sans font-bold uppercase leading-none tracking-[0.06em] text-perks-tag-ink"
          style={{
            ...abs(247, 20, 83, 17),
            fontSize: 9,
            transform: `scale(${0.6 + 0.4 * pop(f, 14)})`,
            opacity: seg(f, 14, 20, LINEAR),
          }}
        >
          At checkout
        </span>

        {ROWS.map((row, i) => {
          const p = sel[i];
          const b = 1 + p;
          const rowPop = pop(f, 8 + i * 6);
          return (
            <div
              key={row.title}
              className="box-border rounded-[14px]"
              style={{
                ...abs(20, row.y - p, 310, 69 + 2 * p),
                borderStyle: "solid",
                borderWidth: b,
                borderColor: mix("--color-accent-lilac", "--color-perks-line", p),
                background: mix("--color-perks-best-bg", "--color-white", p),
                opacity: seg(f, 8 + i * 6, 16 + i * 6, LINEAR),
                transform: `translateY(${(1 - rowPop) * 14}px)`,
              }}
            >
              <span
                className="box-border rounded-full"
                style={{
                  ...abs(14, 25, 18, 18),
                  borderStyle: "solid",
                  borderWidth: 1.5,
                  borderColor: mix("--color-accent-lilac", "--color-perks-radio", p),
                  background: mix("--color-accent-lilac", "--color-white", p),
                }}
              />
              <p
                className="font-display font-bold leading-none text-swag-ink whitespace-nowrap"
                style={{ ...abs(44, 14), fontSize: 16, lineHeight: "22px" }}
              >
                {row.title}
              </p>
              <p
                className="font-sans whitespace-nowrap"
                style={{
                  ...abs(44, 38),
                  fontSize: 12,
                  lineHeight: "15px",
                  color: mix("--color-perks-best-ink", "--color-swag-grey", i === 1 ? 1 : 0),
                }}
              >
                {row.note}
              </p>
            </div>
          );
        })}

        <p className="font-sans leading-none text-hero-muted" style={{ ...abs(20, 294), fontSize: 11, opacity: seg(f, 22, 30, LINEAR) }}>
          Leftover points
        </p>
        <p
          className="font-display font-bold text-swag-ink whitespace-nowrap"
          style={{ ...abs(20, 308), fontSize: 22, lineHeight: "30px", opacity: seg(f, 22, 30, LINEAR) }}
        >
          {pts} pts
        </p>
        <span
          className="flex items-center justify-center rounded-full bg-swag-ink font-sans font-semibold uppercase leading-none tracking-[0.06em] text-white"
          style={{
            ...abs(231, 298, 99, 37),
            fontSize: 12,
            transform: `scale(${(0.6 + 0.4 * pop(f, 58)) * (1 - 0.06 * press)})`,
            opacity: seg(f, 58, 64, LINEAR),
          }}
        >
          Add pass
        </span>
      </div>

      {/* ───────── unlocks card ───────── */}
      <div className="rounded-[20px] bg-white" style={unStyle}>
        <p className={`${LABEL} tracking-[0.1em]`} style={{ ...abs(20, 20), fontSize: 10 }}>
          Your pass unlocks
        </p>
        <p
          className="font-display font-bold text-swag-ink whitespace-nowrap"
          style={{ ...abs(20, 37), fontSize: 20, lineHeight: "27px", letterSpacing: "-0.02em" }}
        >
          Savings, all year
        </p>

        {DEALS.map((d, i) => {
          const hi = win(t, 132 + i * 30, 142 + i * 30, 156 + i * 30, 166 + i * 30);
          const dp = pop(f, 52 + i * 8);
          return (
            <div
              key={d.title}
              style={{
                ...abs(20, d.y, 148, d.h),
                opacity: seg(f, 52 + i * 8, 60 + i * 8, LINEAR),
                transform: `translateX(${(1 - dp) * 10}px)`,
              }}
            >
              {i > 0 && <span className="absolute inset-x-0 top-0 h-px bg-grey-200" />}
              <span
                className="absolute rounded-xl bg-grey-100"
                style={{ left: -8, right: -8, top: d.pad ? 2 : -6, bottom: i === 2 ? 0 : -4, opacity: hi }}
              />
              <span
                className={`absolute rounded-full ${d.dot}`}
                style={{ left: 0, top: d.pad + 7, width: 8, height: 8, transform: `scale(${1 + 0.5 * hi})` }}
              />
              <p
                className="font-display font-bold text-swag-ink whitespace-nowrap"
                style={{ ...abs(16, d.pad), fontSize: 16, lineHeight: "22px" }}
              >
                {d.title}
              </p>
              <p
                className="font-sans text-swag-grey whitespace-nowrap"
                style={{ ...abs(0, d.pad + 24), fontSize: 14, lineHeight: "18px" }}
              >
                {d.note}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
