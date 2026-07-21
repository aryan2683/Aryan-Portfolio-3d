import type { Project } from "../types/portfolio";

const baseUrl = import.meta.env.BASE_URL;

/**
 * Featured order: LangProtect → LangTalk → SmartGen Energy.
 */
export const projects: Project[] = [
  {
    id: "langprotect",
    title: "LangProtect",
    category: "Enterprise AI Security Platform",
    role: "Applied Machine Learning & NLP",
    description:
      "Transformer-based sensitive-data detection for enterprise AI workflows, covering PHI, PCI and secret-code categories. Fine-tuned RoBERTa token-classification models, expanded PHI detection across 12+ entity categories, generated ~200K synthetic training records, and built adversarial evaluation datasets with false-positive/false-negative error analysis.",
    tools: "Python, PyTorch, Hugging Face, RoBERTa, scikit-learn, Optuna",
    image: `${baseUrl}images/langprotect_abstract.svg`,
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
    link: "https://apps.apple.com/in/app/smartgen-ai-energy-tracker/id6736756705",
    confidential: false,
    featured: true,
  },
];
