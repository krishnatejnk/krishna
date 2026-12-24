import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrast, PAIRS, readColorTokens } from "../lib/tokens";

const tokens = readColorTokens(readFileSync("app/globals.css", "utf8"));

describe.each(["light", "dark"] as const)("%s theme", (theme) => {
  it.each(PAIRS)("$use reaches $min:1", ({ fg, bg, min }) => {
    expect(contrast(tokens[theme][fg], tokens[theme][bg])).toBeGreaterThanOrEqual(min);
  });
});

it("measures contrast the way WCAG does", () => {
  expect(contrast("#000000", "#ffffff")).toBeCloseTo(21);
  expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
});
