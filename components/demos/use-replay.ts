"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { checkPrices, readEvents, type Product, type ReplayEvent } from "@/lib/replay";
import { RECORDINGS, type RecordingId } from "@/lib/recordings";

/** One status at a time, so "loading and failed" can't be represented. */
export type ReplayState =
  | { status: "searching" }
  | { status: "answering"; text: string; prices: number; products: Product[] }
  | { status: "done"; text: string; prices: number; products: Product[]; recordedMs: number }
  | { status: "stopped"; text: string }
  | { status: "failed"; text: string };

type Action = ReplayEvent | { type: "stop" } | { type: "fail" };

const textOf = (state: ReplayState) => ("text" in state ? state.text : "");

export function reduce(state: ReplayState, action: Action): ReplayState {
  switch (action.type) {
    case "searching":
      return { status: "searching" };
    case "checked":
      return action.grounded
        ? { status: "answering", text: "", prices: action.prices, products: [] }
        : { status: "failed", text: "" };
    case "text":
      return state.status === "answering" ? { ...state, text: state.text + action.delta } : state;
    case "products":
      return state.status === "answering" ? { ...state, products: action.items } : state;
    case "done":
      return state.status === "answering" ? { ...state, status: "done", recordedMs: action.recordedMs } : state;
    case "stop":
      return { status: "stopped", text: textOf(state) };
    case "fail":
      return { status: "failed", text: textOf(state) };
  }
}

/** The finished state for a recording, so the demo is useful before anyone presses a button. */
const finished = (id: RecordingId): ReplayState => {
  const { answer, products, recordedMs } = RECORDINGS[id];
  return { status: "done", text: answer, products, recordedMs, prices: checkPrices(answer, products).prices };
};

export function useReplay(initial: RecordingId) {
  const [state, dispatch] = useReducer(reduce, initial, finished);
  const current = useRef<AbortController | null>(null);

  const ask = useCallback(async (id: RecordingId, { drop = false } = {}) => {
    current.current?.abort();
    const request = new AbortController();
    current.current = request;
    dispatch({ type: "searching" });
    try {
      const response = await fetch(`/api/replay?id=${id}${drop ? "&drop=1" : ""}`, { signal: request.signal });
      if (!response.ok || !response.body) throw new Error(`Replay failed: ${response.status}`);
      for await (const event of readEvents(response.body)) {
        if (request.signal.aborted) return;
        dispatch(event);
      }
    } catch {
      // Aborting also lands here; a newer request or the Stop button already set the state.
      if (!request.signal.aborted) dispatch({ type: "fail" });
    }
  }, []);

  const stop = useCallback(() => {
    current.current?.abort();
    dispatch({ type: "stop" });
  }, []);

  useEffect(() => () => current.current?.abort(), []);

  return { state, ask, stop };
}
