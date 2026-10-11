/**
 * Shared types for all professional portfolio content.
 * Content lives in `src/data/*` — components should only render these shapes.
 */

export interface ProofPoint {
  id: string;
  value: string;
  label: string;
}

/** A pair of texts cycled by the landing GSAP loop animation. */
export interface RotatingPair {
  primary: string;
  secondary: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  fullName: string;
  /** Primary professional identity, e.g. shown under the name. */
  title: string;
  /** Short positioning statement for the hero. */
  headline: string;
  /** Supporting sentence describing the stack split. */
  supportingLine: string;
  /** Supporting domains of expertise. */
  domains: string[];
  /** Rotating word pairs consumed by the landing loop animation. */
  landingRotation: {
    line1: RotatingPair;
    line2: RotatingPair;
  };
  /** About-section lead sentence. */
  about: string;
  /** Short chips under the About section's motion graphic. */
  aboutAlso: string[];
  proofPoints: ProofPoint[];
  location: string;
}

export interface Capability {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface ExperienceStage {
  id: string;
  /** e.g. "Stage 1" or "Ongoing" */
  label: string;
  title: string;
  /** Projects / scope the stage covers, e.g. "LangTalk · SmartGen Energy". */
  context: string;
  period: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  stages: ExperienceStage[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  /** Focus of Aryan's contribution on the project. */
  role: string;
  description: string;
  /** Short comma-separated list rendered in the carousel "Tools" block. */
  tools: string;
  image: string;
  /** External URL. Omit when no verified public link exists. */
  link?: string;
  /** True when the project is internal/enterprise and has no public link. */
  confidential: boolean;
  /** Featured projects appear first in the work carousel. */
  featured: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface Links {
  github: string;
  linkedin: string;
  /** Display label for the LinkedIn URL (used in the navbar). */
  linkedinLabel: string;
  portfolio: string;
  email: string;
  phone: string;
  /** Path (BASE_URL-aware) to the resume PDF in `public/`. */
  resume: string;
  socials: SocialLink[];
}
