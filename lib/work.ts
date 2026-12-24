export type Slug = "spa-advisor" | "agent-runs" | "shadow-puppets";

type CaseStudy = {
  name: string;
  title: string;
  description: string;
  stack: string;
  links: { label: string; href: string }[];
  sections: { heading: string; paragraphs: string[] }[];
};

export const WORK: Record<Slug, CaseStudy> = {
  "spa-advisor": {
    name: "Spa Product Assistant",
    title: "A shop assistant that can't make up a price",
    description: "Two chat assistants for a skincare shop's catalogue. One helps shoppers, the other helps staff.",
    stack: "TypeScript, Supabase, PostgreSQL with pgvector, Gemini",
    links: [
      { label: "Open the live demo", href: "https://spa-product-assistant.vercel.app" },
      { label: "Read the code", href: "https://github.com/krishnatejnk/spa-product-assistant." },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A language model will happily recommend a product the shop doesn't sell, at a price nobody set. Asking it nicely in the prompt reduced that. It didn't stop it: one test answer came back with invented products and prices.",
        ],
      },
      {
        heading: "Rules the model can't skip",
        paragraphs: [
          "The first step always has to be a search, so no answer starts from the model's memory. Before an answer is shown, code pulls out every dollar amount and compares it with the products that search returned. If one doesn't match, the model gets a single chance to correct it. After that, the shopper sees a safe reply instead.",
          "Product cards follow the same rule. A card only appears for a product the search returned.",
        ],
      },
      {
        heading: "What testing changed",
        paragraphs: [
          "I wrote 46 test questions, including price limits, pregnancy, and an attempt to make it reveal its instructions. Early runs showed real faults: “cheapest moisturizer” ignored price, and a pregnancy question got no advice to see a doctor. Each one became a fix, and the last run passed all 46.",
        ],
      },
      {
        heading: "What I'd do next",
        paragraphs: [
          "Speed is the weak spot. It runs on Gemini's free tier, so a busy moment can mean a wait of ten seconds or more. The live app also shows its answer all at once. The demo on this page streams it, which is how I'd build the next version.",
        ],
      },
    ],
  },
  "agent-runs": {
    name: "Multi-Agent Data Ops",
    title: "See which AI step went wrong, and what fixed it",
    description: "Five AI agents turn a product brief into a checked blog post, and every step is recorded.",
    stack: "Next.js, TypeScript, FastAPI, LangGraph, Supabase",
    links: [{ label: "Read the code", href: "https://github.com/krishnatejnk/multi-agent-content-ops" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "When five agents work in a row, a bad result at the end tells you nothing about where it went bad. I wanted someone to open a run and find the step that failed without reading logs.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "A researcher takes notes from the brief, a writer drafts from them, and a fact-checker compares the two. If it finds a claim the notes don't support, the draft returns to the writer with that claim attached. After two failed retries the run continues with the best draft, so it can't loop forever.",
          "If the fact-checker's own reply can't be read, that counts as a failure. An unchecked draft should never look like a checked one.",
        ],
      },
      {
        heading: "Decisions in this view",
        paragraphs: [
          "The original timeline was a long column of cards. Here the steps sit in one list with bars showing when each ran and for how long, and the detail opens beside it. It starts on the failed step, because that's what people come to find.",
          "The words in this sample are mine, not a real run. The agents, their order and the retry rule come from the project's code.",
        ],
      },
      {
        heading: "What I'd do next",
        paragraphs: [
          "Let a person step in. Today only the fact-checker can send a draft back. I'd add an approval before publishing, with a reason recorded for every rejection.",
        ],
      },
    ],
  },
  "shadow-puppets": {
    name: "Shadow Puppets",
    title: "Your hand becomes a rabbit",
    description: "A webcam toy that turns your hand into a shadow puppet on a candle-lit paper screen.",
    stack: "TypeScript, WebGL, MediaPipe hand tracking, Vite",
    links: [
      { label: "Try it with your hand", href: "https://shadow-puppets-peach.vercel.app" },
      { label: "Read the code", href: "https://github.com/krishnatejnk/shadow-puppets" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Hand tracking gives you 21 points. Join them with lines and you get a stick figure, not a shadow. The hand needed weight, and the change into an animal had to feel like it was still your hand.",
        ],
      },
      {
        heading: "Drawing a believable shadow",
        paragraphs: [
          "Each finger is a chain of tapered segments, thicker at the knuckle than the tip, with a filled palm and a forearm that runs off the screen. A slight blur melts the joins together.",
          "The animals are fixed to your real joints. The rabbit's ears follow your index and middle fingers, and dropping your little finger opens the dog's mouth.",
        ],
      },
      {
        heading: "Keeping the camera private",
        paragraphs: [
          "The camera picture is never drawn or uploaded. The site serves its own copy of the tracking model, and its security rules block connections to anywhere else. I also stayed on an older version of the tracking library, because newer ones were reported to send usage data to Google.",
        ],
      },
      {
        heading: "What I'd do next",
        paragraphs: [
          "Test it with more people. The shapes were tuned on recordings of one hand, and I'd like to know how well they hold up on others.",
        ],
      },
    ],
  },
};

export const SLUGS = Object.keys(WORK) as Slug[];
