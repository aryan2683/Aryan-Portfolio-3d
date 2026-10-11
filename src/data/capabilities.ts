import type { Capability } from "../types/portfolio";

export const capabilities: Capability[] = [
  {
    id: "llm-security",
    title: "LLM SECURITY",
    subtitle: "NER Models for PII, PHI, PCI and Secrets",
    description:
      "I train RoBERTa-based NER models that catch sensitive data before it reaches an LLM — 100+ entities — and benchmark local decision models for prompt-injection detection and security routing.",
    tags: [
      "RoBERTa",
      "NER",
      "PII / PHI / PCI Redaction",
      "Prompt Injection Detection",
      "Intent Classification",
      "AI Guardrails",
    ],
  },
  {
    id: "data-evaluation",
    title: "LIVE EVALUATION",
    subtitle: "Datasets That Train It, Evaluators That Prove It",
    description:
      "I build and clean ~200K-sample datasets per entity pipeline — deduplication, balancing, hard negatives, OCR and formatting variations — and run a production evaluator that measures TP/FP/FN on live traffic to find weak entities.",
    tags: [
      "Dataset Engineering",
      "Hard Negatives",
      "Model Evaluation",
      "Model Observability",
      "Fine-Tuning",
      "Optuna",
    ],
  },
  {
    id: "product-engineering",
    title: "RAG & PRODUCT",
    subtitle: "From Retrieval Pipelines to the App Store",
    description:
      "I engineered a RAG pipeline for a real-time AI avatar and shipped production iOS apps in Swift, SwiftUI and UIKit through 4+ App Store releases — AI that ends up in a product people use.",
    tags: [
      "RAG",
      "Real-Time Streaming",
      "REST APIs",
      "Swift",
      "SwiftUI",
      "Modular Architecture",
      "App Store Deployment",
    ],
  },
];
