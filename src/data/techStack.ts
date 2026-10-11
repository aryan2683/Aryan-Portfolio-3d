/**
 * Tools shown in the orbiting tech-stack section. Every entry comes from the
 * resume's skills list; `icon` keys map to brand icons in TechStack.tsx and
 * entries without one render their `mark` as a monogram.
 */
export interface Tech {
  name: string;
  group: string;
  color: string;
  icon?: string;
  mark?: string;
}

const ML = "AI / Machine Learning";
const IOS = "iOS";
const ENG = "Production & Engineering";

// Inner ring
export const mlStack: Tech[] = [
  { name: "Python", group: ML, color: "#4B8BBE", icon: "python" },
  { name: "PyTorch", group: ML, color: "#EE4C2C", icon: "pytorch" },
  { name: "Hugging Face Transformers", group: ML, color: "#FFD21E", icon: "huggingface" },
  { name: "RoBERTa", group: ML, color: "#d4af37", mark: "Ro" },
  { name: "TensorFlow", group: ML, color: "#FF6F00", icon: "tensorflow" },
  { name: "scikit-learn", group: ML, color: "#F7931E", icon: "sklearn" },
  { name: "Optuna", group: ML, color: "#5C9DFF", icon: "optuna" },
];

// Outer ring
export const productStack: Tech[] = [
  { name: "Swift", group: IOS, color: "#F05138", icon: "swift" },
  { name: "SwiftUI", group: IOS, color: "#3E9BFF", mark: "UI" },
  { name: "UIKit", group: IOS, color: "#7FB6FF", mark: "Kit" },
  { name: "App Store Deployment", group: IOS, color: "#0D96F6", icon: "appstore" },
  { name: "Git", group: ENG, color: "#F05032", icon: "git" },
  { name: "REST APIs", group: ENG, color: "#d4af37", mark: "API" },
];
