"use client";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const VB_W = 480;
const VB_H = 1760;
const STEP = 4;
const INK = "var(--color-ink, #2c2c2c)";
const LINE = "#e9dfd2";
const PEACH = "var(--color-accent-light, #fae9d8)";
const ACCENT = "var(--color-accent, #d4a373)";
const NOTE = "var(--color-paper, #faf6f0)";

// The route only ever moves downward (y never decreases), which lets the scroll position map straight to a point on it.
const ROUTE_A =
  "M100,150 C100,300 370,330 370,520 C370,680 110,720 110,900 C110,1080 370,1100 370,1300";
const ROUTE_B = "M370,1300 C370,1460 240,1480 240,1640";

const srOnly = "sr-only";

const svgText = {
  date: "font-sans text-[13px] font-medium fill-[var(--color-ink-light)]",
  detail: "font-sans text-[14px] font-normal fill-[var(--color-ink-light)]",
  title: "font-hand text-[28px] font-semibold fill-[var(--color-ink)]",
  caption: "font-hand text-2xl font-medium fill-[#75695d]",
  number: "font-sans text-[13px] font-medium fill-[var(--color-ink)]",
};

function Reveal({ at, headY, children }) {
  const opacity = useTransform(headY, [at - 40, at + 10], [0, 1]);
  return <motion.g style={{ opacity }}>{children}</motion.g>;
}

function Note({ x, y, w, h, rot, children }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx={3} fill={NOTE} stroke={LINE} />
      <rect x={x + w / 2 - 18} y={y - 6} width={36} height={12} fill={PEACH} />
      {children}
    </g>
  );
}

function Stop({ x, y, n, here }) {
  return (
    <>
      {here && (
        <circle
          cx={x}
          cy={y}
          r={19}
          fill="none"
          stroke={ACCENT}
          strokeWidth={1.5}
        />
      )}
      <circle
        cx={x}
        cy={y}
        r={13}
        fill={here ? ACCENT : PEACH}
        stroke={INK}
        strokeWidth={1.5}
      />
      <text
        x={x}
        y={y + 4.5}
        textAnchor="middle"
        className={
          here ? "font-sans text-[13px] font-medium fill-white" : svgText.number
        }
      >
        {n}
      </text>
    </>
  );
}

function Leader({ d }) {
  return (
    <path
      d={d}
      stroke="#b7a694"
      strokeWidth={1}
      strokeDasharray="3 3"
      fill="none"
    />
  );
}

function Scenery() {
  return (
    <g aria-hidden="true">
      <circle
        cx={400}
        cy={62}
        r={20}
        fill={PEACH}
        stroke={ACCENT}
        strokeWidth={1.5}
      />
      <circle
        cx={400}
        cy={62}
        r={31}
        fill="none"
        stroke={ACCENT}
        strokeWidth={1}
        strokeDasharray="3 6"
      />
      <g fill="none" stroke="#d8c9b8" strokeWidth={1.3}>
        <path
          transform="translate(190 40)"
          d="M0,0 q8,-14 22,-6 q10,-12 24,-2 q14,-2 12,10 q-4,6 -12,5 h-36 q-10,-2 -10,-7 z"
        />
        <path
          transform="translate(40 86)"
          d="M0,0 q8,-14 22,-6 q10,-12 24,-2 q14,-2 12,10 q-4,6 -12,5 h-36 q-10,-2 -10,-7 z"
        />
      </g>
      <path
        d="M300,90 q6,-8 12,0 q6,-8 12,0"
        fill="none"
        stroke="#6B6558"
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      <g
        transform="translate(34 118)"
        fill="none"
        stroke={INK}
        strokeWidth={1.4}
        strokeLinejoin="round"
      >
        <rect width={22} height={38} rx={4} fill={NOTE} />
        <path d="M5,6 H17 M5,12 H17 M8,31 H14" />
      </g>

      <path
        d="M20,470 L80,375 L110,415 L150,350 L215,470 Z"
        fill="#eee4d8"
        stroke="#b7a694"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d="M150,350 L134,378 L145,373 L151,383 L158,373 L168,378 Z"
        fill={NOTE}
        stroke="#b7a694"
        strokeLinejoin="round"
      />
      <path
        d="M150,385 L178,440 M158,405 L172,435 M80,410 L100,455"
        fill="none"
        stroke="#d8c9b8"
      />
      <path
        d="M290,700 L360,610 L392,650 L440,575 L490,700 Z"
        fill="#eee4d8"
        stroke="#b7a694"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d="M440,575 L426,600 L436,595 L441,604 L448,595 L458,600 Z"
        fill={NOTE}
        stroke="#b7a694"
        strokeLinejoin="round"
      />
      <path
        d="M440,608 L462,665 M448,628 L458,658 M360,640 L380,690"
        fill="none"
        stroke="#d8c9b8"
      />

      <g fill="#f2e9df" stroke={LINE} strokeWidth={1.2}>
        <ellipse cx={80} cy={640} rx={62} ry={28} />
        <ellipse cx={80} cy={636} rx={40} ry={18} fill="none" />
        <ellipse cx={80} cy={632} rx={18} ry={8} fill="none" />
        <ellipse cx={400} cy={1010} rx={70} ry={30} />
        <ellipse cx={400} cy={1006} rx={46} ry={20} fill="none" />
        <ellipse cx={400} cy={1002} rx={22} ry={9} fill="none" />
        <ellipse cx={70} cy={1200} rx={60} ry={26} />
        <ellipse cx={70} cy={1196} rx={38} ry={16} fill="none" />
        <ellipse cx={70} cy={1192} rx={16} ry={7} fill="none" />
      </g>

      {[
        [425, 235, 24, 40],
        [402, 262, 20, 34],
        [26, 52, 22, 36],
        [52, 70, 18, 30],
        [30, 770, 24, 40],
        [58, 795, 20, 34],
        [36, 835, 18, 30],
        [440, 1160, 24, 40],
        [414, 1190, 20, 34],
        [34, 1440, 24, 40],
        [62, 1465, 20, 34],
        [436, 1380, 22, 36],
        [412, 1410, 18, 30],
        [430, 840, 22, 36],
      ].map(([x, y, w, h]) => (
        <use
          key={`${x}-${y}`}
          href="#pm-pine"
          x={x}
          y={y}
          width={w}
          height={h}
        />
      ))}

      <g transform="translate(420 1705)">
        <circle r={28} fill="none" stroke="#b7a694" />
        <path
          d="M0,-24 L6,0 L0,24 L-6,0 Z"
          fill={PEACH}
          stroke="#75695d"
          strokeLinejoin="round"
        />
        <path d="M-24,0 H24" stroke="#75695d" />
        <text y={-34} textAnchor="middle" className={svgText.number}>
          N
        </text>
      </g>
    </g>
  );
}

export default function PathMap() {
  const reduce = useReducedMotion();
  const wrapRef = useRef(null);
  const routeRef = useRef(null);
  const walkerRef = useRef(null);
  const table = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 0.65", "end 0.65"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });
  const done = useMotionValue(1);
  const progress = reduce ? done : smooth;

  // Where the drawing head currently is, in SVG units (top to bottom).
  const headY = useTransform(progress, (v) => v * VB_H);

  // Share of ROUTE_A that is drawn so far: find the point on the route at the head's y.
  const drawn = useTransform(headY, (y) => {
    const t = table.current;
    if (!t) return reduce ? 1 : 0;
    const { ys, len } = t;
    if (y >= ys[ys.length - 1]) return 1;
    if (y <= ys[0]) return 0;
    let lo = 0;
    let hi = ys.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (ys[mid] <= y) lo = mid;
      else hi = mid;
    }
    const frac = (y - ys[lo]) / (ys[hi] - ys[lo] || 1);
    return Math.min(1, ((lo + frac) * STEP) / len);
  });

  const nextOpacity = useTransform(headY, [1400, 1520], [0, 1]);

  useEffect(() => {
    const r = routeRef.current;
    if (!r) return;
    const len = r.getTotalLength();
    const ys = [];
    for (let l = 0; l <= len + STEP; l += STEP)
      ys.push(r.getPointAtLength(Math.min(l, len)).y);
    table.current = { len, ys };
    smooth.jump(smooth.get());
  }, [smooth]);

  useMotionValueEvent(drawn, "change", (v) => {
    const r = routeRef.current;
    const w = walkerRef.current;
    const t = table.current;
    if (!r || !w || !t) return;
    const p = r.getPointAtLength(v * t.len);
    w.setAttribute("transform", `translate(${p.x} ${p.y})`);
  });

  return (
    <section
      aria-labelledby="path-title"
      className="relative isolate overflow-hidden bg-paper px-5 py-14 text-ink sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8%] -top-44 size-[280px] rounded-full bg-accent-light/40 blur-sm"
      />
      <header className="relative mx-auto mb-9 max-w-[620px]">
        <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[.18em] text-accent">
          A little bit of progress
        </p>
        <h2
          id="path-title"
          className="mb-4 inline-block bg-[linear-gradient(transparent_66%,var(--color-accent-light)_66%)] pb-1 pr-2 font-hand text-5xl font-semibold leading-[.95] text-ink sm:text-6xl"
        >
          Path
        </h2>
        <p className="m-0 max-w-[490px] font-sans text-sm leading-[1.85] text-ink-light">
          From unlocking phones to building products. A few milestones, some
          lessons learned, and plenty of road still ahead.
        </p>
      </header>

      <ol className={srOnly}>
        <li>
          October 2022: started in GSM software services (UnlockTool, Pandora,
          Chimera).
        </li>
        <li>July 2025: started learning frontend development.</li>
        <li>Core stack: React, Next.js, TypeScript.</li>
        <li>Now: building real products, MPS Management and Ahl Elkhair.</li>
        <li>On the horizon: Applied AI.</li>
      </ol>

      <div
        ref={wrapRef}
        className="relative mx-auto max-w-190 rounded-[28px] bg-transparent px-2 py-3.5 "
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          role="img"
          aria-labelledby="pm-t pm-d"
          className="block  h-auto w-full overflow-visible"
        >
          <title id="pm-t">Journey map</title>
          <desc id="pm-d">
            A hand-drawn map read from top to bottom. A dotted route crosses a
            swamp, a rockfall and a river, with mountains and hills around, and
            ends at a fogged castle for what comes next.
          </desc>
          <defs>
            <symbol id="pm-pine" viewBox="0 0 24 40">
              <path
                d="M12 2 L20 16 H15 L22 28 H2 L9 16 H4 Z"
                fill="#e6eadc"
                stroke="#9aa58a"
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
              <path d="M12 28 V38" stroke="#9aa58a" strokeWidth={1.5} />
            </symbol>
            <symbol id="pm-rock" viewBox="0 0 34 26">
              <path
                d="M2 24 L6 10 L16 3 L28 8 L32 24 Z"
                fill="#eee3d7"
                stroke="#75695d"
                strokeWidth={1.3}
                strokeLinejoin="round"
              />
              <path
                d="M16 3 L14 14 L20 24 M6 10 L14 14"
                fill="none"
                stroke="#75695d"
              />
            </symbol>
            <mask
              id="pm-reveal"
              maskUnits="userSpaceOnUse"
              x={0}
              y={0}
              width={VB_W}
              height={VB_H}
            >
              <motion.path
                d={ROUTE_A}
                fill="none"
                stroke="#fff"
                strokeWidth={18}
                strokeLinecap="round"
                style={{ pathLength: drawn }}
              />
            </mask>
          </defs>

          <Scenery />

          <Reveal at={1092} headY={headY}>
            <g aria-hidden="true">
              <path
                d="M-10,1070 C80,1115 170,1065 240,1092 S390,1135 490,1090"
                fill="none"
                stroke="#e4edf0"
                strokeWidth={44}
                strokeLinecap="round"
              />
              <path
                d="M-10,1070 C80,1115 170,1065 240,1092 S390,1135 490,1090"
                fill="none"
                stroke="#b8cdd1"
                strokeWidth={1.2}
                strokeDasharray="14 12"
                transform="translate(0 -12)"
              />
              <path
                d="M-10,1070 C80,1115 170,1065 240,1092 S390,1135 490,1090"
                fill="none"
                stroke="#b8cdd1"
                strokeWidth={1.2}
                strokeDasharray="10 14"
                transform="translate(0 12)"
              />
              <text x={30} y={1046} className={svgText.caption}>
                Shipping &amp; learning
              </text>
            </g>
          </Reveal>

          <Reveal at={325} headY={headY}>
            <g aria-hidden="true">
              <ellipse
                cx={235}
                cy={330}
                rx={72}
                ry={24}
                fill="#edf0e5"
                stroke="#aab396"
                strokeWidth={1.2}
                strokeDasharray="5 4"
              />
              <path
                d="M190,332 q8,-5 16,0 t16,0 t16,0 M226,346 q8,-5 16,0 t16,0"
                fill="none"
                stroke="#aab396"
                strokeWidth={1.2}
              />
              <path
                d="M170,322 V296 M300,320 V292 M312,326 V304"
                stroke="#9aa58a"
                strokeWidth={1.5}
              />
              <ellipse cx={170} cy={294} rx={3} ry={8} fill="#b7a694" />
              <ellipse cx={300} cy={290} rx={3} ry={8} fill="#b7a694" />
              <ellipse cx={312} cy={302} rx={2.5} ry={6} fill="#b7a694" />
              <text x={30} y={300} className={svgText.caption}>
                Learning curve
              </text>
            </g>
          </Reveal>

          <path
            ref={routeRef}
            d={ROUTE_A}
            fill="none"
            stroke="#75695d"
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeDasharray="1 9"
            mask="url(#pm-reveal)"
          />

          <Reveal at={1092} headY={headY}>
            <g aria-hidden="true" transform="translate(240 1092) rotate(39)">
              <rect
                x={-46}
                y={-18}
                width={92}
                height={36}
                fill="#ead5bd"
                stroke="#75695d"
                strokeWidth={1.3}
              />
              <path
                d="M-32,-18 V18 M-16,-18 V18 M0,-18 V18 M16,-18 V18 M32,-18 V18"
                stroke="#b99a78"
              />
              <path
                d="M-46,-18 H46 M-46,18 H46"
                stroke="#75695d"
                strokeWidth={2.4}
              />
            </g>
          </Reveal>

          <Reveal at={702} headY={headY}>
            <g aria-hidden="true">
              <use href="#pm-rock" x={218} y={684} width={34} height={26} />
              <use href="#pm-rock" x={244} y={696} width={38} height={29} />
              <use href="#pm-rock" x={222} y={708} width={28} height={21} />
              <text x={292} y={742} className={svgText.caption}>
                Debugging days
              </text>
            </g>
          </Reveal>

          <g
            ref={walkerRef}
            transform={reduce ? "translate(370 1300)" : "translate(100 150)"}
            aria-hidden="true"
          >
            <circle r={6} fill={NOTE} stroke={INK} strokeWidth={1.6} />
          </g>

          <Stop x={100} y={150} n={1} />
          <Leader d="M114,150 H150" />
          <Note x={150} y={108} w={290} h={84} rot={-1.2}>
            <text x={166} y={130} className={svgText.date}>
              Oct 2022
            </text>
            <text x={166} y={158} className={svgText.title}>
              GSM software services
            </text>
            <text x={166} y={178} className={svgText.detail}>
              UnlockTool · Pandora · Chimera
            </text>
          </Note>

          <Reveal at={520} headY={headY}>
            <Stop x={370} y={520} n={2} />
            <Leader d="M356,520 H320" />
            <Note x={30} y={476} w={290} h={88} rot={1}>
              <text x={46} y={498} className={svgText.date}>
                Jul 2025
              </text>
              <text x={46} y={526} className={svgText.title}>
                The frontend chapter
              </text>
              <text x={46} y={548} className={svgText.detail}>
                JavaScript · React · UI engineering
              </text>
            </Note>
          </Reveal>

          <Reveal at={900} headY={headY}>
            <Stop x={110} y={900} n={3} />
            <Leader d="M124,900 H160" />
            <Note x={160} y={858} w={280} h={84} rot={-1}>
              <text x={176} y={880} className={svgText.date}>
                Since Jul 2025
              </text>
              <text x={176} y={908} className={svgText.title}>
                Core stack
              </text>
              <text x={176} y={928} className={svgText.detail}>
                React · Next.js · TypeScript
              </text>
            </Note>
          </Reveal>

          <Reveal at={1300} headY={headY}>
            <Stop x={370} y={1300} n={4} here />
            <Leader d="M351,1300 H320" />
            <Note x={30} y={1250} w={290} h={108} rot={1.2}>
              <text x={46} y={1272} className={svgText.date}>
                You are here
              </text>
              <text x={46} y={1300} className={svgText.title}>
                Real products
              </text>
              <text x={46} y={1320} className={svgText.detail}>
                MPS Management
              </text>
              <text x={46} y={1340} className={svgText.detail}>
                Ahl Elkhair
              </text>
            </Note>
          </Reveal>

          <motion.g style={{ opacity: nextOpacity }} aria-hidden="true">
            <path
              d={ROUTE_B}
              fill="none"
              stroke="#b7a694"
              strokeWidth={2}
              strokeLinecap="round"
              strokeDasharray="6 8"
            />
            <path
              d="M370,1450 c10,-28 22,-8 30,-26 s20,20 32,-4 M375,1464 c12,-24 24,-4 34,-22 s18,18 30,-2 M382,1438 c8,-14 18,-2 26,-14 M390,1432 l-4,-6 M408,1446 l5,-5 M426,1438 l4,-6"
              fill="none"
              stroke="#9aa58a"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            <text x={350} y={1498} className={svgText.caption}>
              Unknown territory
            </text>
            <path
              d="M300,1650 V1580 H306 V1586 H312 V1580 H318 V1586 H324 V1580 H330 V1650"
              fill="#f2e9df"
              stroke="#b7a694"
              strokeWidth={1.4}
              strokeDasharray="4 3"
            />
            <circle
              cx={320}
              cy={1655}
              r={32}
              fill="#f0e8df"
              stroke="#d8c9b8"
              strokeDasharray="5 4"
            />
            <circle
              cx={352}
              cy={1672}
              r={22}
              fill="#f0e8df"
              stroke="#d8c9b8"
              strokeDasharray="5 4"
            />
            <circle
              cx={285}
              cy={1666}
              r={18}
              fill="#f0e8df"
              stroke="#d8c9b8"
              strokeDasharray="5 4"
            />
            <circle
              cx={240}
              cy={1640}
              r={14}
              fill="var(--color-paper, #faf6f0)"
              stroke="#b7a694"
              strokeWidth={1.5}
              strokeDasharray="3 3"
            />
            <text
              x={240}
              y={1645}
              textAnchor="middle"
              className={svgText.number}
            >
              ?
            </text>
            <Leader d="M226,1640 H200" />
            <Note x={30} y={1608} w={170} h={64} rot={-1.5}>
              <text x={46} y={1630} className={svgText.date}>
                On the horizon
              </text>
              <text x={46} y={1658} className={svgText.title}>
                Applied AI
              </text>
            </Note>
          </motion.g>
        </svg>
        
      </div>
      <p className="mx-auto mt-[18px] max-w-[560px] text-center font-sans text-[11px] leading-[1.7] tracking-[.04em] text-ink-light">
        Still learning. Still building. One step at a time.
      </p>
    </section>
  );
}
