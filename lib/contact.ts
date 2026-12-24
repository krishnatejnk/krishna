import { z } from "zod";

export const EMAIL = "krishnatejnk@gmail.com";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Add your name so I know who's writing."),
  message: z
    .string()
    .trim()
    .min(10, "Write at least a sentence, so I can reply usefully.")
    .max(1500, "Keep it under 1,500 characters. Longer messages can be cut off by some email apps."),
});
export type ContactInput = z.infer<typeof contactSchema>;

export function mailtoFor({ name, message }: ContactInput): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name}`)}`;
}
