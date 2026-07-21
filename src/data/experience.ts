import type { Education, Experience } from "../types/portfolio";

/**
 * Quokka Labs is the single employer entry. LangTalk, SmartGen Energy and
 * LangProtect are stages of responsibility inside it — not separate jobs.
 */
export const experience: Experience[] = [
  {
    id: "quokka-labs",
    company: "Quokka Labs",
    role: "Associate Software Engineer",
    location: "Noida, India",
    period: "FEB 2025–NOW",
    summary:
      "Evolved from production iOS engineering into applied machine learning and AI security within the same role — shipping App Store applications first, then moving to transformer-based sensitive-data detection.",
    stages: [
      {
        id: "stage-ios",
        label: "Stage 1",
        title: "Production iOS Engineering",
        context: "LangTalk · SmartGen Energy",
        period: "2025 →",
        description:
          "Built and shipped production iOS features using Swift, SwiftUI and UIKit — streaming AI chat, audio and transcription workflows, plan comparison, subscriptions and App Store releases.",
      },
      {
        id: "stage-ml",
        label: "Stage 2",
        title: "Applied ML & AI Security",
        context: "LangProtect",
        period: "CURRENT",
        description:
          "Fine-tune RoBERTa token-classification models for PHI, PCI and secret-code detection — synthetic data generation, adversarial evaluation datasets and model error analysis.",
      },
      {
        id: "stage-ongoing",
        label: "Ongoing",
        title: "Engineering Contributions",
        context: "Across Projects",
        period: "ONGOING",
        description:
          "Architecture decisions, App Store releases, pull-request reviews, cross-functional collaboration and technical interviews.",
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
      "Completed Computer Science engineering in Noida and built a strong foundation in software engineering, app architecture, and delivery.",
  },
];
