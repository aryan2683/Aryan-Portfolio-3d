import type { Profile } from "../types/portfolio";

export const profile: Profile = {
  firstName: "ARYAN",
  lastName: "SINGHAL",
  fullName: "Aryan Singhal",
  title: "AI Engineer · ML & LLM Security",
  headline:
    "I build the guardrails that keep sensitive data out of LLMs — and measure them on live traffic.",
  supportingLine:
    "Python, PyTorch and Hugging Face for sensitive-data redaction and prompt-injection defense. Swift for the App Store products I shipped before.",
  domains: ["LLM Security", "NLP & Named Entity Recognition", "Model Evaluation"],
  // Short single words only — the hero rotation animation stacks these two lines
  // in the same space, so long/multi-word values overlap. Keep each ≤ 8 chars.
  landingRotation: {
    line1: { primary: "AI", secondary: "LLM" },
    line2: { primary: "Engineer", secondary: "Security" },
  },
  about:
    "I train the models that redact sensitive data before an LLM ever sees it — then prove they hold up on live traffic.",
  aboutAlso: [
    "AI Engineer @ Quokka Labs",
    "RAG pipeline for a real-time AI avatar",
    "Prompt-injection model benchmarking",
    "iOS in Swift before AI",
  ],
  proofPoints: [
    { id: "entities", value: "100+", label: "Sensitive-Data Entities" },
    { id: "samples", value: "~200K", label: "Samples per Entity Pipeline" },
    { id: "releases", value: "4+", label: "App Store Releases" },
  ],
  location: "Ghaziabad, India",
};
