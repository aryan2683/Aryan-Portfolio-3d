import type { Education, Experience } from "../types/portfolio";

/**
 * Quokka Labs is the single employer entry. LangProtect, AI Avatar and the
 * iOS applications are bodies of work inside it — not separate jobs.
 */
export const experience: Experience[] = [
  {
    id: "quokka-labs",
    company: "Quokka Labs",
    role: "Associate Software Engineer",
    location: "Noida, India",
    period: "FEB 2025–NOW",
    summary:
      "AI engineering on production NLP and LLM security — sensitive-data redaction, live model evaluation and prompt-injection defenses. Earlier in the same role, shipped multiple App Store iOS products in Swift.",
    stages: [
      {
        id: "stage-langprotect",
        label: "LLM Security",
        title: "Sensitive-Data Redaction",
        context: "LangProtect",
        period: "01",
        description:
          "Trained RoBERTa-based NER models for PII, PHI, PCI and secrets across 100+ sensitive-data entities. Built and cleaned ~200K-sample datasets per entity pipeline with deduplication, balancing, hard negatives and OCR/formatting variations. Built a production evaluator that continuously measures TP/FP/FN on live traffic, and benchmarked local decision models for prompt-injection detection and security routing on accuracy, latency and resource usage.",
      },
      {
        id: "stage-avatar",
        label: "Conversational AI",
        title: "RAG-Based Real-Time Avatar Pipeline",
        context: "AI Avatar",
        period: "02",
        description:
          "Engineered a RAG-based conversational pipeline that grounds responses in retrieved knowledge before generation, and integrated it with real-time avatar and streaming infrastructure. Evaluated Beyond Presence, HeyGen, Tavus, Anam and LiveKit against production requirements.",
      },
      {
        id: "stage-ios",
        label: "Mobile",
        title: "Production iOS Applications",
        context: "LangTalk · SmartGen Energy",
        period: "03",
        description:
          "Shipped production iOS applications using Swift, SwiftUI and UIKit, including AI-powered functionality and 4+ App Store releases.",
      },
    ],
  },
];

export const education: Education[] = [
  {
    id: "jiit",
    degree: "B.Tech, Computer Science and Engineering",
    institution: "Jaypee Institute of Information Technology",
    period: "2021–25",
    description:
      "Bachelor of Technology in Computer Science and Engineering, Noida, India.",
  },
];
