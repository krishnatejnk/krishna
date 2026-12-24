import { cn } from "@/lib/utils";

const METHODS = [
  { name: "Size of the boat in the picture", value: 75.5, best: true },
  { name: "Apple Depth Pro", value: 61.9 },
  { name: "Depth Anything V2", value: 42.7 },
];

export function DistanceMethods() {
  return (
    <figure className="mt-6 max-w-xl">
      <figcaption className="font-medium">Judging how far away a boat is, near or mid-range</figcaption>
      <dl className="mt-3 grid gap-3">
        {METHODS.map(({ name, value, best }) => (
          <div key={name}>
            <dt className="flex justify-between gap-4 text-meta">
              <span className={cn(!best && "text-ink-soft")}>{name}</span>
            </dt>
            <dd className="mt-1 flex items-center gap-2.5 text-meta tabular-nums">
              <span aria-hidden className={cn("h-3 rounded-r-[4px]", best ? "bg-primary" : "bg-line-strong")} style={{ width: `${value * 0.85}%` }} />
              {value}%
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
