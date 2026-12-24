"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import type { ShapeId } from "@/lib/puppets/facing";
import { paint, type PuppetRecording } from "@/lib/puppets/scene";
import { useReducedMotion } from "./use-reduced-motion";

const SHAPES: { value: ShapeId; label: string }[] = [
  { value: "rabbit", label: "Rabbit" },
  { value: "dog", label: "Dog" },
  { value: "snail", label: "Snail" },
  { value: "swan", label: "Swan" },
];
const WIDTH = 960;
const HEIGHT = 540;

export function PuppetStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const cache = useRef(new Map<ShapeId, PuppetRecording>());
  const [shape, setShape] = useState<ShapeId>("rabbit");
  const [morph, setMorph] = useState(100);
  const [paused, setPaused] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState<{ shape: ShapeId; recording: PuppetRecording } | "failed" | null>(null);
  const calm = useReducedMotion();
  // Until someone presses the button, follow the system's motion setting.
  const playing = !(paused ?? calm);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "300px" });
    if (canvas.current) watcher.observe(canvas.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const request = new AbortController();
    const load = async () => {
      try {
        let recording = cache.current.get(shape);
        if (!recording) {
          const response = await fetch(`/puppets/${shape}.json`, { signal: request.signal });
          if (!response.ok) throw new Error(`${response.status}`);
          recording = (await response.json()) as PuppetRecording;
          cache.current.set(shape, recording);
        }
        setLoaded({ shape, recording });
      } catch {
        if (!request.signal.aborted) setLoaded("failed");
      }
    };
    void load();
    return () => request.abort();
  }, [shape, visible]);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    const layer = Object.assign(document.createElement("canvas"), { width: WIDTH, height: HEIGHT }).getContext("2d");
    if (!ctx || !layer || !visible || !loaded || loaded === "failed") return;

    let frame = 0;
    let last = 0;
    const draw = (now: number) => {
      if (playing && last) clock.current += now - last;
      last = now;
      paint(ctx, layer, loaded.recording, loaded.shape, morph / 100, clock.current);
      if (playing) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [loaded, morph, playing, visible]);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-[radial-gradient(ellipse_at_50%_62%,#ffd28a,#e98a35_48%,#7c2c14_100%)] sm:aspect-video">
        {/* The mask is white on black; inverting and multiplying it leaves only the shadow. */}
        <canvas
          ref={canvas}
          width={WIDTH}
          height={HEIGHT}
          role="img"
          aria-label={`Shadow of a hand making a ${shape}, played back from recorded hand positions`}
          className="absolute inset-0 size-full object-cover mix-blend-multiply blur-[1.5px] invert"
        />
        {loaded === "failed" ? (
          <p role="alert" className="absolute inset-x-5 bottom-5 rounded-control bg-bad-tint px-4 py-3 text-bad">
            This recording didn&apos;t load. Pick another animal, or refresh the page.
          </p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Segmented label="Animal" value={shape} onChange={setShape} options={SHAPES} />
        <div className="flex min-w-64 flex-1 items-center gap-3 text-meta">
          <span aria-hidden>Hand</span>
          <Slider label="Change from hand to animal" value={[morph]} onValueChange={([value]) => setMorph(value)} max={100} step={5} />
          <span aria-hidden>Animal</span>
        </div>
        <Button variant="outline" size="small" onClick={() => setPaused(playing)}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          {playing ? "Pause" : "Play"}
        </Button>
      </div>
    </div>
  );
}
