import type { Profile } from "../types/portfolio";

export const profile: Profile = {
  firstName: "ARYAN",
  lastName: "SINGHAL",
  fullName: "Aryan Singhal",
  title: "Associate Software Engineer",
  headline:
    "Building production mobile experiences and intelligent security models.",
  supportingLine:
    "Swift, SwiftUI and UIKit for production mobile products. Python, PyTorch and Hugging Face for sensitive-data detection.",
  domains: ["iOS Engineering", "Applied Machine Learning", "NLP & AI Security"],
  // Short single words only — the hero rotation animation stacks these two lines
  // in the same space, so long/multi-word values overlap. Keep each ≤ 8 chars.
  landingRotation: {
    line1: { primary: "iOS", secondary: "ML" },
    line2: { primary: "SwiftUI", secondary: "PyTorch" },
  },
  about:
    "I am an Associate Software Engineer working across production iOS development and applied machine learning. I have contributed to production mobile applications using Swift, SwiftUI and UIKit, and currently develop transformer-based security models for PHI, PCI and secret-code detection using Python, PyTorch and Hugging Face. I care about end-to-end engineering ownership — from architecture and API integration to evaluation, error analysis and release readiness — and about building products that are both reliable and intelligent.",
  proofPoints: [
    { id: "releases", value: "4+", label: "App Store Releases" },
    { id: "hybrid", value: "iOS + ML", label: "Production Experience" },
  ],
  location: "Noida, India",
};
