import { z } from "zod";

/** The contract between the stream route and the chat panel. Both sides import it. */
export const replayEvent = z.discriminatedUnion("type", [
  z.object({ type: z.literal("searching") }),
  z.object({ type: z.literal("checked"), prices: z.number().int(), grounded: z.boolean() }),
  z.object({ type: z.literal("text"), delta: z.string() }),
  z.object({
    type: z.literal("products"),
    items: z.array(z.object({ id: z.number(), brand: z.string(), name: z.string(), price: z.number() })),
  }),
  z.object({ type: z.literal("done"), recordedMs: z.number() }),
]);
export type ReplayEvent = z.infer<typeof replayEvent>;
export type Product = Extract<ReplayEvent, { type: "products" }>["items"][number];

/**
 * Reads newline-delimited JSON from a response body. A network chunk can end
 * halfway through a line, so the unfinished tail waits for the next chunk.
 *
 * Some hosts close a dropped response as if it had ended normally, so only the
 * "done" event proves that the whole answer arrived.
 */
export async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<ReplayEvent> {
  const reader = body.pipeThrough(new TextDecoderStream() as ReadableWritablePair<string, Uint8Array>).getReader();
  let buffer = "";
  let complete = false;
  const parse = (line: string) => {
    const event = replayEvent.parse(JSON.parse(line));
    if (event.type === "done") complete = true;
    return event;
  };
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += value;
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) if (line) yield parse(line);
    }
    if (buffer) yield parse(buffer);
    if (!complete) throw new Error("The connection closed before the answer finished");
  } finally {
    await reader.cancel();
  }
}

const dollars = (text: string) =>
  [...text.matchAll(/\$\s?(\d{1,4}(?:[.,]\d{2})?)/g)].map((m) => Number(m[1].replace(",", ".")).toFixed(2));

/** Every price quoted in an answer must belong to a product the search returned. */
export function checkPrices(answer: string, products: Pick<Product, "price">[]) {
  const known = new Set(products.map((p) => p.price.toFixed(2)));
  const quoted = [...new Set(dollars(answer))];
  return { prices: quoted.length, grounded: quoted.every((price) => known.has(price)) };
}
