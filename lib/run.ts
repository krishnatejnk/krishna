export type AgentName = "researcher" | "writer" | "fact_checker" | "style_polisher" | "grader";

type StepBase = { id: string; ms: number; summary: string; output: string };

/** Only a fact check can fail, and only a grade has scores, so the type says so. */
export type Step =
  | (StepBase & { agent: "researcher" | "writer" | "style_polisher"; attempt?: number })
  | (StepBase & { agent: "fact_checker"; verdict: "pass" })
  | (StepBase & { agent: "fact_checker"; verdict: "fail"; claim: string })
  | (StepBase & { agent: "grader"; scores: { clarity: number; correctness: number; completeness: number } });

export const AGENT_LABEL: Record<AgentName, string> = {
  researcher: "Researcher",
  writer: "Writer",
  fact_checker: "Fact-checker",
  style_polisher: "Style polisher",
  grader: "Grader",
};

/**
 * A sample run, written by hand. The agents, their order, the retry rule and
 * the pass/fail check match agent-service/graph.py; the text and times do not
 * come from a real run.
 */
export const SAMPLE_RUN: Step[] = [
  { id: "1", agent: "researcher", ms: 3100, summary: "Reads the brief and lists what can be claimed", output: "The export feature supports CSV and PDF. It is available to workspace admins. Large exports are emailed when ready." },
  { id: "2", agent: "writer", ms: 4200, attempt: 1, summary: "Drafts the post from those notes", output: "Admins can now export any report as CSV or PDF. Exports finish in under ten seconds, and large ones arrive by email." },
  { id: "3", agent: "fact_checker", ms: 1800, verdict: "fail", claim: "Exports finish in under ten seconds", summary: "Compares the draft with the notes", output: "One claim has no support in the research notes, so the draft goes back to the writer." },
  { id: "4", agent: "writer", ms: 3600, attempt: 2, summary: "Rewrites with the failed claim attached", output: "Admins can now export any report as CSV or PDF. Large exports arrive by email when they are ready." },
  { id: "5", agent: "fact_checker", ms: 1700, verdict: "pass", summary: "Checks the new draft", output: "Every claim matches the research notes." },
  { id: "6", agent: "style_polisher", ms: 2400, summary: "Tightens the wording, adds no facts", output: "Export any report as CSV or PDF. If it's a big one, we'll email it to you when it's ready. Available to workspace admins." },
  { id: "7", agent: "grader", ms: 1200, scores: { clarity: 5, correctness: 5, completeness: 4 }, summary: "Scores the post against the brief", output: "Scores are out of 5." },
];
