import type { Links } from "../types/portfolio";

const baseUrl = import.meta.env.BASE_URL;

export const links: Links = {
  github: "https://github.com/aryan2683",
  linkedin: "https://www.linkedin.com/in/aryan-singhal-1215b32aa/",
  linkedinLabel: "linkedin.com/in/aryan-singhal-1215b32aa",
  portfolio: "https://aryan-portfolio-3d-awrq.vercel.app",
  email: "aryansinghal126@gmail.com",
  phone: "+91 9911131674",
  // File verified to exist at public/Aryan_Singhal_Resume.pdf
  resume: `${baseUrl}Aryan_Singhal_Resume.pdf`,
  socials: [
    { id: "github", label: "GitHub", url: "https://github.com/aryan2683" },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/aryan-singhal-1215b32aa/",
    },
  ],
};
