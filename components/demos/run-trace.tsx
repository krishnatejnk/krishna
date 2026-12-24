"use client";

import { CornerLeftUp } from "lucide-react";
import { Tabs } from "radix-ui";
import { Badge } from "@/components/ui/badge";
import { AGENT_LABEL, SAMPLE_RUN, type Step } from "@/lib/run";
import { cn } from "@/lib/utils";

const TOTAL = SAMPLE_RUN.reduce((sum, step) => sum + step.ms, 0);
const STEPS = SAMPLE_RUN.map((step, i) => ({
  ...step,
  start: SAMPLE_RUN.slice(0, i).reduce((sum, before) => sum + before.ms, 0),
}));
const seconds = (ms: number) => `${(ms / 1000).toFixed(1)} s`;

/** Vertical tabs: arrow keys walk the run, and the panel shows the chosen step. */
export function RunTrace() {
  return (
    <Tabs.Root
      defaultValue="3"
      orientation="vertical"
      className="overflow-hidden rounded-panel border bg-raised lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
    >
      <div className="lg:border-r">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5">
          <p className="font-semibold">
            Release post <span className="font-normal text-ink-soft tabular-nums">{seconds(TOTAL)}, 1 retry</span>
          </p>
          <Badge>Sample run</Badge>
        </header>
        <Tabs.List aria-label="Steps in this run" className="grid">
          {STEPS.map((step) => (
            <Tabs.Trigger
              key={step.id}
              value={step.id}
              className="group grid min-h-13 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 border-b px-5 py-2.5 text-left -outline-offset-3 transition-colors duration-fast last:border-b-0 hover:bg-panel data-[state=active]:bg-panel sm:grid-cols-[13.5rem_minmax(0,1fr)_3.25rem]"
            >
              <span className="flex items-center gap-2 font-medium whitespace-nowrap group-data-[state=active]:text-primary">
                {AGENT_LABEL[step.agent]}
                <StepNote step={step} />
              </span>
              <span aria-hidden className="relative order-last col-span-2 h-2 sm:order-none sm:col-span-1">
                <span
                  className={cn(
                    "absolute inset-y-0 rounded-[4px] bg-line-strong transition-colors duration-base group-data-[state=active]:bg-primary",
                  )}
                  style={{ left: `${(step.start / TOTAL) * 100}%`, width: `${(step.ms / TOTAL) * 100}%` }}
                />
              </span>
              <span className="text-right text-meta text-ink-soft tabular-nums">{seconds(step.ms)}</span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>

      <div className="border-t bg-panel lg:border-t-0">
        {STEPS.map((step) => (
          <Tabs.Content key={step.id} value={step.id} className="min-h-64 animate-enter p-5 -outline-offset-3 sm:p-7">
            <p className="text-ink-soft">{step.summary}</p>
            <StepOutput step={step} />
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  );
}

function StepNote({ step }: { step: Step }) {
  if (step.agent === "fact_checker") {
    return step.verdict === "fail" ? <Badge tone="warn">Failed</Badge> : <Badge tone="good">Passed</Badge>;
  }
  if (step.agent === "writer" && step.attempt === 2) return <span className="text-meta font-normal text-ink-soft">retry</span>;
  return null;
}

function StepOutput({ step }: { step: Step }) {
  if (step.agent === "grader") {
    return (
      <dl className="mt-5 grid gap-3">
        {Object.entries(step.scores).map(([name, score]) => (
          <div key={name} className="flex items-baseline justify-between border-b pb-2">
            <dt className="capitalize">{name}</dt>
            <dd className="text-title font-semibold tabular-nums">{score}<span className="text-meta font-normal text-ink-soft"> / 5</span></dd>
          </div>
        ))}
      </dl>
    );
  }
  if (step.agent === "fact_checker" && step.verdict === "fail") {
    return (
      <div className="mt-5 grid gap-4">
        <blockquote className="rounded-control bg-warn-tint px-4 py-3 text-lead text-warn">{step.claim}</blockquote>
        <p className="flex gap-2.5">
          <CornerLeftUp aria-hidden className="mt-1 size-4 shrink-0 text-ink-soft" />
          {step.output}
        </p>
      </div>
    );
  }
  return <p className="mt-5 text-lead">{step.output}</p>;
}
