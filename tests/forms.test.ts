import { expect, it } from "vitest";
import { contactSchema, mailtoFor } from "../lib/contact";
import { decisionSchema } from "../lib/decision";

it("escapes characters that would break a mailto link", () => {
  const url = mailtoFor({ name: "A & B", message: "Hi?\nBody=1&cc=x" });
  expect(url).toContain("subject=Hello%20from%20A%20%26%20B&body=Hi%3F%0ABody%3D1%26cc%3Dx");
});

it("rejects a message of only spaces", () => {
  expect(contactSchema.safeParse({ name: "Sam", message: "            " }).success).toBe(false);
});

it("needs a reason for either decision", () => {
  for (const outcome of ["approved", "rejected"]) expect(decisionSchema.safeParse({ outcome, reason: "" }).success).toBe(false);
});
