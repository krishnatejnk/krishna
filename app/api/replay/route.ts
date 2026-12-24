import { isRecordingId, RECORDINGS } from "@/lib/recordings";
import { checkPrices, type ReplayEvent } from "@/lib/replay";

/** Long waits in the recording are shortened, so nobody sits through a rate limit. */
const MAX_WAIT_MS = 2200;

const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => (clearTimeout(timer), resolve()), { once: true });
  });

/**
 * Streams a recorded answer as newline-delimited JSON.
 * `?drop=1` cuts the connection partway, to exercise the client's error state.
 */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const id = params.get("id");
  if (!isRecordingId(id)) return Response.json({ error: "Unknown recording" }, { status: 404 });

  const { answer, products, recordedMs } = RECORDINGS[id];
  const { signal } = request;
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: ReplayEvent) => controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      send({ type: "searching" });
      await pause(Math.min(recordedMs, MAX_WAIT_MS), signal);
      if (signal.aborted) return;
      // As in the live app, the whole answer is checked before any of it is shown.
      send({ type: "checked", ...checkPrices(answer, products) });

      const words = answer.match(/\S+\s*/g) ?? [];
      for (const [i, delta] of words.entries()) {
        await pause(28, signal);
        if (signal.aborted) return;
        if (params.has("drop") && i === 12) return controller.error(new Error("Connection dropped"));
        send({ type: "text", delta });
      }
      send({ type: "products", items: products });
      send({ type: "done", recordedMs });
      controller.close();
    },
  });

  return new Response(body, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" },
  });
}
