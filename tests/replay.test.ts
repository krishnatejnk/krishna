import { describe, expect, it } from "vitest";
import { reduce } from "../components/demos/use-replay";
import { RECORDINGS } from "../lib/recordings";
import { checkPrices, readEvents, type ReplayEvent } from "../lib/replay";

const streamOf = (chunks: Uint8Array[]) =>
  new ReadableStream<Uint8Array>({
    start(controller) {
      chunks.forEach((chunk) => controller.enqueue(chunk));
      controller.close();
    },
  });

const collect = async (stream: ReadableStream<Uint8Array>) => {
  const events: ReplayEvent[] = [];
  for await (const event of readEvents(stream)) events.push(event);
  return events;
};

describe("readEvents", () => {
  const events: ReplayEvent[] = [{ type: "searching" }, { type: "text", delta: "crème é " }, { type: "done", recordedMs: 5 }];
  const bytes = new TextEncoder().encode(events.map((e) => JSON.stringify(e)).join("\n") + "\n");

  it("survives chunks that split lines and characters", async () => {
    const single = Array.from(bytes, (byte) => Uint8Array.of(byte));
    expect(await collect(streamOf(single))).toEqual(events);
  });

  it("rejects an event it doesn't know", async () => {
    await expect(collect(streamOf([new TextEncoder().encode('{"type":"surprise"}\n')]))).rejects.toThrow();
  });

  it("treats a stream that closes before the done event as a dropped connection", async () => {
    const cut = new TextEncoder().encode('{"type":"searching"}\n{"type":"text","delta":"Try "}\n');
    await expect(collect(streamOf([cut]))).rejects.toThrow("before the answer finished");
  });
});

describe("checkPrices", () => {
  it.each(Object.entries(RECORDINGS))("accepts the recorded answer %s", (_, { answer, products }) => {
    expect(checkPrices(answer, products).grounded).toBe(true);
  });

  it("catches a price that no product has", () => {
    expect(checkPrices("Only $19.99 today", [{ price: 27 }])).toEqual({ prices: 1, grounded: false });
  });
});

describe("reduce", () => {
  it("keeps the partial answer when the connection drops", () => {
    const answering = { status: "answering", text: "Try the", prices: 1, products: [] } as const;
    expect(reduce({ ...answering, products: [] }, { type: "fail" })).toEqual({ status: "failed", text: "Try the" });
  });

  it("never shows an answer whose prices failed the check", () => {
    expect(reduce({ status: "searching" }, { type: "checked", prices: 1, grounded: false })).toEqual({ status: "failed", text: "" });
  });
});
