import type { Product } from "./replay";

type Recording = { question: string; answer: string; products: Product[]; recordedMs: number };

/** Real answers from the Spa Product Assistant's evaluation run on 27 November 2026, unedited. */
export const RECORDINGS = {
  cheaper: {
    question: "I use the Footlogix Cracked Heel Foam but want something cheaper.",
    answer:
      "Try the Gehwol Med Salve for Cracked Skin ($27 CAD) or Gehwol Extra Foot Cream ($23.50 CAD). Both offer targeted hydration for rough, cracked heels at a lower price point than your current foam.",
    products: [
      { id: 293, brand: "Gehwol", name: "Med Salve", price: 27 },
      { id: 152, brand: "Gehwol", name: "Extra Foot Cream", price: 23.5 },
    ],
    recordedMs: 2043,
  },
  pregnant: {
    question: "I'm pregnant, is retinol safe and what should I use instead?",
    answer:
      "Please check with your doctor, pharmacist, or midwife before using any active skincare ingredients during pregnancy. Generally, traditional retinoids (retinol) are avoided while pregnant. Instead, you can look for pregnancy-safe alternatives like antioxidant serums with Vitamin C and peptides to support radiance and hydration.\n\nKINE-C SERUM ($198 CAD, in stock) is a lightweight antioxidant serum with 10% Vitamin C and peptides to help target aging and brighten the skin safely.",
    products: [{ id: 260, brand: "Vivier", name: "Kine-C Serum", price: 198 }],
    recordedMs: 1435,
  },
  missing: {
    question: "Do you sell shampoo for curly hair?",
    answer:
      "We don't currently carry shampoo in our hair care selection. Is there anything else I can help you find, perhaps for your skincare routine?",
    products: [],
    recordedMs: 8457,
  },
} satisfies Record<string, Recording>;

export type RecordingId = keyof typeof RECORDINGS;
export const isRecordingId = (id: string | null): id is RecordingId => id !== null && Object.hasOwn(RECORDINGS, id);

/** Response time in ms for all 46 questions in that run. */
export const LATENCIES = {
  shopper: [1423, 1291, 1185, 1442, 4258, 7079, 1407, 5464, 4196, 1780, 2043, 14678, 1748, 1519, 6770, 8457, 7317, 4537, 2152, 1519, 1435, 1321, 4654, 9654, 14266, 1473, 2351, 2134, 6793, 4358, 20633],
  staff: [2320, 1932, 1549, 1879, 4348, 2571, 4765, 1888, 1616, 1589, 2531, 4107, 14687, 7020, 7338],
};
