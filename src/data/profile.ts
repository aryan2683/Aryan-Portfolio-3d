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
    "I am an AI Engineer working on production NLP and LLM security at Quokka Labs. On LangProtect I train RoBERTa-based NER models that redact PII, PHI, PCI and secrets across 100+ sensitive-data entities, build the ~200K-sample datasets behind each entity pipeline, and run a production evaluator that measures true positives, false positives and false negatives on live traffic. I have also engineered a RAG pipeline for a real-time AI avatar and benchmarked local models for prompt-injection detection. Before AI, I shipped iOS products in Swift through 4+ App Store releases — so I care as much about what reaches production as what scores well offline.",
  proofPoints: [
    { id: "entities", value: "100+", label: "Sensitive-Data Entities" },
    { id: "samples", value: "~200K", label: "Samples per Entity Pipeline" },
    { id: "releases", value: "4+", label: "App Store Releases" },
  ],
  location: "Ghaziabad, India",
};
