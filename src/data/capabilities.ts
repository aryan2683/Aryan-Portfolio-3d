import type { Capability } from "../types/portfolio";

export const capabilities: Capability[] = [
  {
    id: "applied-ml",
    title: "APPLIED ML & AI SECURITY",
    subtitle: "Transformer Models for Sensitive-Data Detection",
    description:
      "I fine-tune RoBERTa token-classification models for PHI, PCI and secret-code detection — generating synthetic datasets, building adversarial evaluations and running false-positive/false-negative error analysis.",
    tags: [
      "RoBERTa",
      "NER",
      "Token Classification",
      "PHI · PCI · Secrets",
      "Synthetic Data",
      "Adversarial Evaluation",
      "Error Analysis",
    ],
  },
  {
    id: "ios-engineering",
    title: "PRODUCTION IOS ENGINEERING",
    subtitle: "End-to-End Mobile Product Delivery",
    description:
      "I build and ship production iOS features end-to-end — streaming AI chat, audio transcription, push notifications, subscriptions and in-app purchases — through App Store delivery.",
    tags: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "MVVM",
      "REST APIs",
      "Subscriptions & IAP",
      "App Store",
    ],
  },
  {
    id: "ownership",
    title: "ENGINEERING OWNERSHIP",
    subtitle: "Architecture, Reviews and Release Ownership",
    description:
      "I own work beyond the code — modular architecture, state management, performance optimization including reducing unnecessary API calls, PR reviews, production debugging, technical interviews and release ownership.",
    tags: [
      "Modular Architecture",
      "State Management",
      "Performance",
      "PR Reviews",
      "Production Debugging",
      "Technical Interviews",
      "Release Ownership",
    ],
  },
];
