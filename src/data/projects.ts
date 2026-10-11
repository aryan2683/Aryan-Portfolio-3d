import type { Project } from "../types/portfolio";

const baseUrl = import.meta.env.BASE_URL;

/**
 * Featured order: LangProtect → AI Avatar → LangTalk → SmartGen Energy.
 */
export const projects: Project[] = [
  {
    id: "langprotect",
    title: "LangProtect",
    category: "Enterprise AI Security Platform",
    role: "LLM Security & Sensitive-Data Redaction",
    description:
      "The models that decide what an LLM is allowed to see. Trained RoBERTa-based NER models for PII, PHI, PCI and secrets across 100+ sensitive-data entities, built ~200K-sample datasets per entity pipeline with hard negatives and OCR/formatting variations, and shipped a production evaluator that tracks TP/FP/FN on live traffic to surface weak entities and recurring failures.",
    tools:
      "Python, PyTorch, Hugging Face Transformers, RoBERTa, NER, Optuna, scikit-learn",
    image: `${baseUrl}images/langprotect_og.jpg`,
    link: "https://www.langprotect.com",
    confidential: false,
    featured: true,
  },
  {
    id: "ai-avatar",
    title: "AI Avatar",
    category: "RAG-Based Real-Time Avatar Pipeline",
    role: "Conversational AI Engineering",
    description:
      "A real-time AI avatar that answers from retrieved knowledge rather than guesswork. Engineered the RAG-based conversational pipeline, integrated it with real-time avatar and streaming infrastructure, and evaluated Beyond Presence, HeyGen, Tavus, Anam and LiveKit against production requirements.",
    tools: "RAG, Conversational AI, Real-Time Streaming, Avatar Platform Evaluation",
    image: `${baseUrl}images/ai_avatar_abstract.svg`,
    confidential: true,
    featured: true,
  },
  {
    id: "langtalk",
    title: "LangTalk",
    category: "AI Language Learning App (App Store Release)",
    role: "Production iOS Engineering",
    description:
      "Production iOS frontend for an AI language-learning product — onboarding, language preferences, streaming AI chat, audio and transcription workflows, push notifications, analytics, subscriptions and in-app purchases.",
    tools: "Swift, SwiftUI, UIKit, Streaming AI Chat, Subscriptions & IAP",
    image: `${baseUrl}images/langtalk_store.png`,
    link: "https://apps.apple.com/in/app/langtalk-learn-languages/id6478437989",
    confidential: false,
    featured: true,
  },
  {
    id: "smartgen",
    title: "SmartGen Energy",
    category: "AI-Powered Energy Platform (App Store Release)",
    role: "Production iOS Engineering",
    description:
      "Production iOS application for energy usage — AI-powered recommendations, plan comparison, supplier switching, bank-details and account workflows, tariff and recommendation APIs, with modular architecture and state-management optimization.",
    tools: "Swift, SwiftUI, UIKit, REST APIs, State Management",
    image: `${baseUrl}images/smartgen_store.webp`,
    // Listed on the UK App Store only — the /in/ storefront URL 404s.
    link: "https://apps.apple.com/gb/app/smartgen-ai-energy-tracker/id6736756705",
    confidential: false,
    featured: true,
  },
];
