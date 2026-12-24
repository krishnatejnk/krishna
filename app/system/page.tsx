import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Approval } from "@/components/demos/approval";
import { ControlSamples } from "@/components/demos/control-samples";
import { MotionTokens } from "@/components/demos/motion-tokens";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { contrast, PAIRS, readColorTokens, type Theme } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Design system",
  description: "The colours, components, motion and accessibility rules this site is built from.",
};

const THEMES: Theme[] = ["light", "dark"];

function Section({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-8 border-t py-12 lg:grid-cols-[19rem_minmax(0,1fr)] lg:py-16">
      <div>
        <h2 className="text-title">{title}</h2>
        <p className="mt-3 max-w-[48ch] text-ink-soft">{intro}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function SystemPage() {
  const tokens = readColorTokens(await readFile(path.join(process.cwd(), "app/globals.css"), "utf8"));

  return (
    <div className="shell pt-14 lg:pt-20">
      <h1 className="text-section">The parts this site is made from</h1>
      <p className="mt-5 mb-14 max-w-[58ch] text-lead text-ink-soft">
        One stylesheet holds every colour, size and duration. Components only use their names, so a change there reaches
        every screen.
      </p>

      <Section title="Colour" intro="The reds come from the shirt in my portrait. A test measures each pair below in both themes, and the checks fail if one gets too faint to read.">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Contrast table">
          <table className="w-full min-w-[34rem] text-left text-meta">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4 font-medium">Used for</th>
                {THEMES.map((theme) => <th key={theme} className="py-2 pr-4 font-medium capitalize">{theme}</th>)}
                <th className="py-2 font-medium">Minimum</th>
              </tr>
            </thead>
            <tbody>
              {PAIRS.map(({ fg, bg, min, use }) => (
                <tr key={use} className="border-b">
                  <th scope="row" className="py-2.5 pr-4 font-normal">{use}</th>
                  {THEMES.map((theme) => {
                    const colours = { color: tokens[theme][fg], backgroundColor: tokens[theme][bg] };
                    return (
                      <td key={theme} className="py-2.5 pr-4">
                        <span className="inline-flex items-center gap-3 tabular-nums">
                          {/* A 3:1 pair is only allowed for borders, so it's shown as one, not as text. */}
                          <span
                            aria-hidden
                            className="grid h-8 w-12 place-items-center rounded-control border font-semibold"
                            style={min < 4.5 ? { backgroundColor: colours.backgroundColor, borderColor: colours.color } : colours}
                          >
                            {min < 4.5 ? null : "Aa"}
                          </span>
                          {contrast(colours.color, colours.backgroundColor).toFixed(1)}
                        </span>
                      </td>
                    );
                  })}
                  <td className="py-2.5 tabular-nums">{min}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Type" intro="Radio Canada, drawn for the country's public broadcaster. The larger cut sets headings, the regular one sets everything else.">
        <div className="grid gap-5">
          <p className="font-display text-section font-semibold tracking-tight">Section heading</p>
          <p className="font-display text-title font-semibold">Title, for cards and dialogs</p>
          <p className="text-lead">Lead text, for the first thing under a heading</p>
          <p>Body text, for reading</p>
          <p className="text-meta text-ink-soft">Small text, for dates and details</p>
        </div>
      </Section>

      <Section title="Buttons and status" intro="One filled button per group. Every status has an icon as well as a colour, so it still reads without colour vision.">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="quiet">Quiet</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Badge>Draft</Badge>
          <Badge tone="good">Passed</Badge>
          <Badge tone="warn">Needs a decision</Badge>
          <Badge tone="bad">Failed</Badge>
        </div>
      </Section>

      <Section title="Controls" intro="Built on Radix, so arrow keys, focus and screen reader names come from tested code. Touch targets are 44 pixels tall on phones.">
        <ControlSamples />
      </Section>

      <Section title="Asking a person first" intro="When software suggests something with consequences, a person decides and says why. This is an example made for this page, not a shipped product.">
        <Approval />
      </Section>

      <Section title="Motion" intro="Three durations. Things arrive gently and leave quickly. If your device asks for less motion, the durations drop to almost nothing everywhere at once.">
        <MotionTokens />
      </Section>
    </div>
  );
}
