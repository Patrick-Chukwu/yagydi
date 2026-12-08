import { collaborators } from "./team";

export type PartnerLogo = {
  name: string;
  src: string | null;
};

/** Partner logos come from `collaborators` in ./team.ts, so they are listed only once. */
export const partnerLogos: readonly PartnerLogo[] = collaborators.map((collaborator) => ({
  name: collaborator.name,
  src: collaborator.logo,
}));

export const partnership = {
  heading: "Partnership",
  intro: "Collaboration is at the heart of our impact.",
  partnerWith: [
    "Schools and universities",
    "Government agencies",
    "Civil society organisations",
    "NGOs, CBOs, and international networks",
    "Private sector and tech companies",
    "Development partners and donor agencies",
  ],
  coCreate: [
    "Joint programmes",
    "Sponsored cohort opportunities",
    "Digital and climate innovation pilots",
    "Research and policy collaborations",
    "Youth mentoring and leadership pipelines",
  ],
  impact: "Scalable, lasting solutions that create community-wide change.",
  partnerLogos,
} as const;
