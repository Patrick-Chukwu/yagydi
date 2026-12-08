/**
 * Team, advisory committee and collaborators shown on the About page (/about#team).
 *
 * This is the ONLY file you need to edit to add a person or change a photo:
 *   1. Put the photo in /public/images (any name, e.g. "kazeem-ibrahim.jpg").
 *   2. Add or edit an entry below and set `image: "/images/<file name>"`.
 *   3. Leave `image` out and the card shows a circle with the person's initials.
 *
 * Cards appear in the order they are listed here, grouped by `group`.
 */

export type TeamGroupId = "leadership" | "coordinators" | "advisory";

export type TeamGroup = {
  id: TeamGroupId;
  title: string;
  intro?: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  group: TeamGroupId;
  /** Path under /public, e.g. "/images/zara-jiddum.jpg". Omit to show an initials avatar. */
  image?: string;
  bio?: string;
  linkedin?: string;
  location?: string;
  /** Shown as the large highlighted card at the top of its group. */
  featured?: boolean;
  /** Name not confirmed yet: shows a generic avatar instead of initials. */
  nameToBeConfirmed?: boolean;
};

export type Collaborator = {
  name: string;
  /** Path under /public, e.g. "/images/collaborators/unilorin.png". */
  logo: string;
  href?: string;
};

export const teamNotice =
  "A well rounded team of young people with diverse skills and experiences, working together to achieve our mission.";

/** Display order of the groups on the About page. */
export const teamGroups: readonly TeamGroup[] = [
  { id: "leadership", title: "Leadership / Board of Directors" },
  { id: "coordinators", title: "Programmes Coordinators" },
  { id: "advisory", title: "National Advisory Committee" },
];

/*
 * Photos currently in /public/images that are NOT yet linked to anyone.
 * Their filenames carry no names, so they could not be matched reliably.
 * To link one, copy its path into the right person's `image` field.
 *   - /images/team1.png — glasses, beige suit, red striped tie, grey backdrop
 *   - /images/team2.png — blue-and-white patterned native attire, black backdrop
 *   - /images/team3.png — dark navy shirt, greying beard, light grey backdrop
 *   - /images/team4.png — white hijab and white attire, blue-grey backdrop
 *   - /images/team5.png — teal hijab, pink-framed glasses, brown backdrop
 */

export const teamMembers: readonly TeamMember[] = [
  // ── Leadership / Board of Directors ──────────────────────────────────────
  {
    id: "kamal-alao-ashimiyu",
    name: "Kamal Alao Ashimiyu",
    role: "Founder / Executive Director",
    group: "leadership",
    featured: true,
    image: "/images/team3.png",
  },
  {
    id: "hauwa-kumche",
    name: "Hauwa Kumche",
    role: "Director of Regional Development and Strategic Partnerships",
    group: "leadership",
    image: "/images/team4.png",
    // TODO: verify image — no photo matched by filename
  },
  {
    id: "zulfat-aliu-oyetunji",
    // Spelling: notes also have "Oyestunji". "Oyetunji" used; nothing in the codebase or filenames contradicts it.
    name: "Zulfat Aliu Oyetunji",
    role: "Director of Strategy, Policy, and Governance",
    group: "leadership",
    image: "/images/team5.png",
    // TODO: verify image — no photo matched by filename
  },
  {
    id: "alabi-tawakalitu-omolara",
    name: "Alabi Tawakalitu Omolara",
    role: "Director of Safeguarding and Inclusion",
    group: "leadership",
    image: "/images/alabi.png",
    // TODO: verify image — no photo matched by filename
  },
  {
    id: "kazeem-ibrahim",
    name: "Kazeem Ibrahim",
    role: "Director of Skills and Bootcamp Training",
    group: "leadership",
    image: "/images/kazeem.png",
    // TODO: verify image — no photo matched by filename
  },

  // ── Programmes Coordinators ─────────────────────────────────────────────
  {
    id: "zara-abdullahi-jiddum",
    name: "Zara Abdullahi Jiddum",
    role: "Programmes Coordinator",
    location: "Adamawa State",
    group: "coordinators",
    image: "/images/zara.png",
    // TODO: verify image — no photo matched by filename
  },
  {
    // TODO: add name and photo for the Kwara State coordinator
    id: "kwara-coordinator",
    name: "Seyi Ogbonlaiye",
    role: "Programmes Coordinator",
    location: "Kwara State",
    group: "coordinators",
    image: "/images/seyi.png",
    nameToBeConfirmed: true,
  },

  // ── National Advisory Committee ─────────────────────────────────────────
  {
    id: "rasaq-muhammed-adisa",
    name: "Prof. Rasaq Muhammed Adisa, PhD",
    role: "Associate Professor of Mass Communication, University of Ilorin",
    group: "advisory",
    image: "/images/team1.png",
    // TODO: verify image — no photo matched by filename
    bio: "Rasaq M. Adisa, PhD, is an Associate Professor of Mass Communication at the University of Ilorin. He holds a B.A. in Mass Communication (BUK), an M.Sc. in Mass Communication (UNILAG) and a PhD in Communication (UUM, Malaysia). He has served as a Course Material Writer for NOUN, Internal/External PhD Examiner, PG Coordinator and SIWES Coordinator in the Department of Mass Communication at Unilorin, and as Managing Editor of the department's journal. He has also been an External Moderator for Fed Poly Offa and the College of Arabic and Legal Studies, Ilorin. Nationally, he has served as a JAMB Supervisor and an INEC Ward Collation Officer. Internationally, he is a Research Resource Person at the Norwegian Research Institute, Kenya. He has published widely in journals, conference proceedings and book chapters, and has supervised over 15 Master's dissertations and one PhD thesis.",
  },
  {
    id: "rasheed-adebiyi",
    name: "Dr. Rasheed Adebiyi, PhD, ARPA",
    role: "Senior Lecturer, Fountain University; Acting Director, Centre for Research, Innovation and Technology",
    group: "advisory",
    image: "/images/team2.png",
    linkedin: "https://www.linkedin.com/in/rasheed-adebiyi-phd-arpa-b1599751/",
    // TODO: verify image — no photo matched by filename
    bio: "Rasheed Adebiyi is an academic and communication specialist with over a decade of experience in higher education, strategic communication, research, monitoring and evaluation (M&E), and solutions-oriented journalism. As a Senior Lecturer at Fountain University and Acting Director of the Centre for Research, Innovation and Technology, he connects academia with practical community impact. He is a certified global trainer in Solutions Journalism and co-convenes networks across West Africa that bring innovative reporting into media education and practice. His work focuses on creativity, leadership, and evidence-based solutions in public relations, media studies and civic engagement, with a strong record in curriculum design, stakeholder collaboration and strengthening Nigeria's media ecosystem.",
  },
];

/**
 * Partner / collaborator logos. The "Collaborators" heading is hidden while this is empty.
 * Example: { name: "University of Ilorin", logo: "/images/collaborators/unilorin.png", href: "https://unilorin.edu.ng" }
 */
export const collaborators: readonly Collaborator[] = [
  { name: "Skills Builder Partnership", logo: "/images/partner1.png" },
  { name: "Affinity Innovative Hub", logo: "/images/partner2.png" },
  { name: "Biuda", logo: "/images/partner3.png" },
  { name: "Audible Voices Education and Leadership Development Initiative", logo: "/images/partner4.png" },
  { name: "Community Impacts International", logo: "/images/partner5.png" },
  { name: "Rainbowmed Diagnostic Services Limited (RDSL)", logo: "/images/partner6.png" },
  { name: "SpoTech", logo: "/images/partner7.png" }, // TODO: verify spelling of name
  { name: "Onífàárí", logo: "/images/partner8.png" },
  // TODO: add organisation name — logo has no text (two faces and a hand)
  { name: "Partner organisation", logo: "/images/partner9.png" },
  { name: "Skill4Youth", logo: "/images/partner10.png" },
  { name: "Kopa Sabi", logo: "/images/partner11.png" }, // TODO: verify name
  { name: "Valuemast Global", logo: "/images/partner12.png" },
];

export function membersOf(group: TeamGroupId) {
  return teamMembers.filter((member) => member.group === group);
}
