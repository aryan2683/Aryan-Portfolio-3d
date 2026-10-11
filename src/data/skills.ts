import type { SkillGroup } from "../types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    skills: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Hugging Face Transformers",
      "RoBERTa",
      "NLP",
      "NER",
      "Model Training",
      "Fine-Tuning",
      "Dataset Engineering",
      "Model Evaluation",
      "Optuna",
      "scikit-learn",
    ],
  },
  {
    id: "llm-security",
    title: "LLM / AI Security",
    skills: [
      "LLM Security",
      "PII / PHI / PCI Redaction",
      "Prompt Injection Detection",
      "Intent Classification",
      "Local / Open-Weight Models",
      "AI Guardrails",
    ],
  },
  {
    id: "engineering",
    title: "Production & Engineering",
    skills: ["Model Observability", "REST APIs", "Git", "Modular Architecture"],
  },
  {
    id: "ios",
    title: "iOS",
    skills: ["Swift", "SwiftUI", "UIKit", "MVVM", "App Store Deployment"],
  },
];
