"use client";

import { RotateCcw, Square } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RECORDINGS, type RecordingId } from "@/lib/recordings";
import { useReplay } from "./use-replay";

const QUESTIONS: { id: RecordingId; label: string }[] = [
  { id: "cheaper", label: "Something cheaper than my heel foam" },
  { id: "pregnant", label: "Is retinol safe while pregnant?" },
  { id: "missing", label: "Do you sell shampoo?" },
];

const price = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });

export function Advisor() {
  const [asked, setAsked] = useState<RecordingId>("cheaper");
  const { state, ask, stop } = useReplay("cheaper");
  const busy = state.status === "searching" || state.status === "answering";

  const start = (id: RecordingId, options?: { drop: boolean }) => {
    setAsked(id);
    void ask(id, options);
  };

  return (
    <section aria-label="Product advisor demo" className="flex min-h-[36rem] flex-col rounded-panel border bg-raised">
      <header className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
        <p className="font-semibold">Product advisor</p>
        <Badge>Replaying real answers</Badge>
      </header>

      <div className="flex flex-1 flex-col gap-4 px-5 py-5">
        <p className="max-w-[85%] self-end rounded-panel rounded-br-[3px] bg-primary px-4 py-2.5 text-on-primary">
          {RECORDINGS[asked].question}
        </p>
        <Answer state={state} onRetry={() => start(asked)} />
      </div>

      {/* Screen readers hear the status and the finished answer, not every word as it lands. */}
      <p role="status" className="sr-only">
        {state.status === "searching" && "Searching the catalogue"}
        {state.status === "done" && `Answer: ${state.text}`}
        {state.status === "stopped" && "Stopped"}
      </p>

      <footer className="border-t px-5 py-4">
        {busy ? (
          <Button variant="outline" size="small" onClick={stop}>
            <Square aria-hidden /> Stop
          </Button>
        ) : (
          <div className="flex flex-wrap gap-2">
            {QUESTIONS.map(({ id, label }) => (
              <Button key={id} variant="outline" size="small" onClick={() => start(id)} className="whitespace-normal text-left">
                {label}
              </Button>
            ))}
            <Button variant="quiet" size="small" onClick={() => start(asked, { drop: true })}>
              Test a dropped connection
            </Button>
          </div>
        )}
      </footer>
    </section>
  );
}

function Answer({ state, onRetry }: { state: ReturnType<typeof useReplay>["state"]; onRetry: () => void }) {
  if (state.status === "searching") {
    return <p className="animate-pulse-soft text-ink-soft">Searching the catalogue</p>;
  }

  const { text } = state;
  return (
    <div className="grid max-w-[92%] gap-3">
      {"prices" in state && state.prices > 0 ? (
        <Badge tone="good" className="animate-enter justify-self-start">
          {state.prices === 1 ? "Price matches the catalogue" : `${state.prices} prices match the catalogue`}
        </Badge>
      ) : null}
      {text ? (
        <p aria-hidden={state.status === "answering"} className="whitespace-pre-line">
          {text}
        </p>
      ) : null}

      {"products" in state && state.products.length > 0 ? (
        <ul className="grid gap-2">
          {state.products.map((product) => (
            <li key={product.id} className="flex animate-enter items-baseline justify-between gap-4 rounded-control bg-panel px-3.5 py-2.5">
              <span>
                <span className="font-medium">{product.name}</span> <span className="text-ink-soft">{product.brand}</span>
              </span>
              <span className="font-medium tabular-nums">{price.format(product.price)}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {state.status === "done" ? (
        <p className="text-meta text-ink-soft">
          Took {(state.recordedMs / 1000).toFixed(1)} s on 27 November 2026{state.recordedMs > 2200 ? ", shortened here" : ""}
        </p>
      ) : null}
      {state.status === "stopped" ? <p className="text-meta text-ink-soft">You stopped this answer.</p> : null}
      {state.status === "failed" ? (
        <div role="alert" className={"grid justify-items-start gap-2.5 rounded-control bg-bad-tint px-3.5 py-3 text-bad"}>
          <p>The connection dropped, so this answer is incomplete.</p>
          <Button variant="outline" size="small" onClick={onRetry} className="border-bad text-bad hover:bg-transparent">
            <RotateCcw aria-hidden /> Ask again
          </Button>
        </div>
      ) : null}
    </div>
  );
}
