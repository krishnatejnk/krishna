import { z } from "zod";

export const decisionSchema = z.object({
  outcome: z.enum(["approved", "rejected"]),
  reason: z.string().trim().min(5, "Give a short reason, so the next person knows why."),
});
export type Decision = z.infer<typeof decisionSchema>;
