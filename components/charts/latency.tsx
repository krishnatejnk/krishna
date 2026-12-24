"use client";

import { useState } from "react";
import { LATENCIES } from "@/lib/recordings";

const MAX = 21;
const LEFT = 76;
const WIDTH = 760;
const x = (s: number) => LEFT + (s / MAX) * (WIDTH - LEFT - 16);
const RADIUS = 5.5;

type Dot = { id: string; group: string; s: number; cx: number; cy: number };

/** Stacks dots that would overlap, so all 46 stay visible and hoverable. */
function layout(group: string, values: number[], baseline: number): Dot[] {
  const placed: Dot[] = [];
  for (const [i, ms] of values.toSorted((a, b) => a - b).entries()) {
    const cx = x(ms / 1000);
    let level = 0;
    while (placed.some((d) => Math.hypot(d.cx - cx, d.cy - (baseline - level * 4)) < RADIUS * 2 + 1.5)) level++;
    placed.push({ id: `${group}-${i}`, group, s: ms / 1000, cx: Math.round(cx * 10) / 10, cy: baseline - level * 4 });
  }
  return placed;
}

const SHOPPER = 170;
const STAFF = 240;
const DOTS = [...layout("Shopper", LATENCIES.shopper, SHOPPER), ...layout("Staff", LATENCIES.staff, STAFF)];
const sorted = [...LATENCIES.shopper, ...LATENCIES.staff].toSorted((a, b) => a - b);
const MEDIAN = (sorted[22] + sorted[23]) / 2000;
const BUCKETS: [string, number, number][] = [["Under 2 s", 0, 2], ["2 to 5 s", 2, 5], ["5 to 10 s", 5, 10], ["Over 10 s", 10, 99]];

export function LatencyChart() {
  const [active, setActive] = useState<Dot | null>(null);
  return (
    <figure>
      <figcaption>
        <p className="text-title font-semibold">Half the answers arrive in {MEDIAN.toFixed(1)} seconds or less</p>
        <p className="text-meta text-ink-soft">
          Response time for 46 test questions, one dot each. The slow tail is Gemini&apos;s free tier limiting requests.
        </p>
      </figcaption>
      <div className="relative mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Response time chart">
        <svg viewBox={`0 0 ${WIDTH} 280`} className="min-w-[36rem] w-full" role="img" aria-label={`Dot plot. Median ${MEDIAN.toFixed(1)} seconds, slowest 20.6 seconds. The table below has the counts.`} onPointerLeave={() => setActive(null)}>
          {[0, 5, 10, 15, 20].map((tick) => (
            <g key={tick}>
              <line x1={x(tick)} x2={x(tick)} y1={24} y2={248} className="stroke-line" />
              <text x={x(tick)} y={268} textAnchor="middle" className="fill-ink-soft text-[13px]">{tick} s</text>
            </g>
          ))}
          <line x1={x(MEDIAN)} x2={x(MEDIAN)} y1={24} y2={248} className="stroke-ink" strokeWidth={1.5} />
          <text x={x(MEDIAN) + 8} y={34} className="fill-ink text-[13px] font-medium">Median</text>
          <text x={0} y={SHOPPER + 4} className="fill-ink text-[14px]">Shopper</text>
          <text x={0} y={STAFF + 4} className="fill-ink text-[14px]">Staff</text>
          {DOTS.map((dot) => (
            <circle
              key={dot.id}
              cx={dot.cx}
              cy={dot.cy}
              r={active?.id === dot.id ? RADIUS + 2 : RADIUS}
              className="fill-primary stroke-ground stroke-[1.5]"
              onPointerEnter={() => setActive(dot)}
            />
          ))}
          {active ? (
            <g pointerEvents="none" transform={`translate(${Math.min(active.cx, WIDTH - 130)} ${active.cy - 42})`}>
              <rect width={118} height={28} rx={6} className="fill-ink" />
              <text x={59} y={19} textAnchor="middle" className="fill-ground text-[13px]">{active.group}, {active.s.toFixed(1)} s</text>
            </g>
          ) : null}
        </svg>
      </div>
      <details className="mt-3 text-meta">
        <summary className="min-h-11 cursor-pointer content-center font-medium sm:min-h-0">Show as a table</summary>
        <table className="mt-2 w-full max-w-md text-left tabular-nums">
          <thead>
            <tr className="border-b"><th className="py-1.5 font-medium">Response time</th><th className="font-medium">Shopper</th><th className="font-medium">Staff</th></tr>
          </thead>
          <tbody>
            {BUCKETS.map(([label, from, to]) => (
              <tr key={label} className="border-b">
                <td className="py-1.5">{label}</td>
                {[LATENCIES.shopper, LATENCIES.staff].map((group, i) => (
                  <td key={i}>{group.filter((ms) => ms / 1000 >= from && ms / 1000 < to).length}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
