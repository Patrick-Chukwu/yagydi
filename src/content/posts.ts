export const postCategories = ["News", "Story", "Event", "Blog"] as const;

export type PostCategory = (typeof postCategories)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  /** YYYY-MM-DD */
  date: string;
  image: string;
  author: string;
  body: readonly string[];
  registrationUrl?: string;
};

// TODO: replace with real content
export const posts = [
  {
    slug: "placeholder-news-1",
    title: "Free health outreach brings testing closer to home",
    excerpt: "For some families getting a child tested means finding the money for two things at once: the test itself and the journey into town. Families could get that test in their own community. The Young and Gifted Youth Development Initiative (YAGYDI) held its first community wellness outreach in Ajangbadi, reaching at least 100 residents in Ilorin South Local Government Area",
    category: "News",
    date: "2026-08-24",
    image: "/images/post4.png",
    author: "YAGYDI TEAM",
    body: [
      "Children received free genotype and blood-group testing. Adults could get screened for hepatitis B and have their blood pressure checked. The team also spoke with residents about nutrition, personal hygiene and preventive healthcare. The questions that shaped the outreach Programme coordinator Oluwaseyi Ogbonlaiye explained why the team chose these services. Two gaps stood out in conversations about family health. Parents had questions about their children's genotype, and some adults had never had an opportunity to get screened for hepatitis.",
      "“We realised that many parents do not know their children's genotype, and many adults have never been screened for hepatitis,” she told the News Agency of Nigeria. For YAGYDI, the children's testing was part of its Know Your Blood Group & Genotype Project. In Ajangbadi, that work brought two distinct pieces of information within reach of families. One test identified a child's blood group. The other checked the child's haemoglobin genotype, the information parents often mean when they ask whether their child is AA, AS or SS. Offering both tests locally gave families a way to answer those questions without arranging a separate trip for testing. What the team found Aminat Saliu, a YAGYDI volunteer, described the adult screening work. Alongside blood pressure checks, the team offered hepatitis B screening to residents who might otherwise struggle to reach a testing centre. Saidat Hassan, a medical laboratory scientist at the outreach, reported that the hepatitis B tests carried out that day all returned negative results. She also spoke with residents about future health checks and ways to reduce their risk of infection.",
      "Why the location mattered: \n\n Ruqayat Abdulazeez, who spoke on behalf of the community head, drew attention to older residents. She explained that age can make the journey for healthcare difficult, while the cost puts it further out of reach. Two residents who took part, Bolaji Nasir and Ahmed Olarewaju, thanked the team for bringing the services to Ajangbadi. Their accounts help explain what the turnout alone cannot capture. For a parent, the day offered a chance to learn a child's blood group and genotype close to home. For an older resident, it meant getting a blood pressure check without first finding transport into town. For YAGYDI, that was the purpose of choosing Ajangbadi for the outreach: to bring the tests to the people who needed them."
    ],
  },
  {
    slug: "placeholder-story-1",
    title: "Free health outreach brings testing closer to home for 100 residents in Ajangbadi",
    excerpt: "AJANGBADI, KWARA STATE — For some families in Ajangbadi, getting a child tested means finding the money for two things at once: the test itself and the journey into town. On Monday, 24 August 2026, families could get that test in their own community. The Young and Gifted Youth Development Initiative (YAGYDI) held its first community wellness outreach in Ajangbadi, reaching at least 100 residents in Ilorin South Local Government Area",
    category: "News",
    date: "2026-08-24",
    image: "/images/post1.png",
    author: "YAGYDI TEAM",
    body: [
      "Children received free genotype and blood-group testing. Adults could get screened for hepatitis B and have their blood pressure checked. The team also spoke with residents about nutrition, personal hygiene and preventive healthcare. The questions that shaped the outreach Programme coordinator Oluwaseyi Ogbonlaiye explained why the team chose these services. Two gaps stood out in conversations about family health. Parents had questions about their children's genotype, and some adults had never had an opportunity to get screened for hepatitis.",
      "“We realised that many parents do not know their children's genotype, and many adults have never been screened for hepatitis,” she told the News Agency of Nigeria. For YAGYDI, the children's testing was part of its Know Your Blood Group & Genotype Project. In Ajangbadi, that work brought two distinct pieces of information within reach of families. One test identified a child's blood group. The other checked the child's haemoglobin genotype, the information parents often mean when they ask whether their child is AA, AS or SS. Offering both tests locally gave families a way to answer those questions without arranging a separate trip for testing. What the team found Aminat Saliu, a YAGYDI volunteer, described the adult screening work. Alongside blood pressure checks, the team offered hepatitis B screening to residents who might otherwise struggle to reach a testing centre. Saidat Hassan, a medical laboratory scientist at the outreach, reported that the hepatitis B tests carried out that day all returned negative results. She also spoke with residents about future health checks and ways to reduce their risk of infection.",
      "Why the location mattered: \n\n Ruqayat Abdulazeez, who spoke on behalf of the community head, drew attention to older residents. She explained that age can make the journey for healthcare difficult, while the cost puts it further out of reach. Two residents who took part, Bolaji Nasir and Ahmed Olarewaju, thanked the team for bringing the services to Ajangbadi. Their accounts help explain what the turnout alone cannot capture. For a parent, the day offered a chance to learn a child's blood group and genotype close to home. For an older resident, it meant getting a blood pressure check without first finding transport into town. For YAGYDI, that was the purpose of choosing Ajangbadi for the outreach: to bring the tests to the people who needed them."
    ],
  },
  {
    slug: "placeholder-event-1",
    title: "Menstrual health at school: YAGYDI brings health education to girls in Yola",
    excerpt: "For a girl approaching her first period, some of the most pressing questions are practical. What should she expect? How can she manage her period during the school day? Who can she speak to privately if she needs help? On 8 October 2026, the Young and Gifted Youth Development Initiative (YAGYDI) made room for that conversation at the School of Arabic and Islamic Studies in Yola, Adamawa State.",
    category: "Event",
    date: "2026-10-08",
    image: "/images/post2.png",
    author: "YAGYDI TEAM",
    body: [
      "YAGYDI held a health education programme for girls at the school, focusing on menstrual health, personal hygiene and everyday habits that support well-being. The aim was to give girls information they could use and create an environment where they could take part comfortably, whether they were preparing for their first period or already managing menstruation.",
      "Why the school setting matters",
      "A period can begin in the middle of a lesson. A girl may need to ask to leave the classroom, find menstrual materials or approach an adult she trusts. Each step involves a decision, sometimes at a moment when she would prefer as little attention as possible. Learning about menstruation beforehand gives her time to think through those decisions and identify whom she can ask for support. Holding the programme at the School of Arabic and Islamic Studies brought the subject into a place where girls spend much of their day. It also gave menstrual health a place alongside other subjects that young people learn about as they grow. A girl should be able to seek information about her body with the same confidence she brings to a question about her schoolwork.",
      "Making room for questions and privacy: YAGYDI placed a safe and supportive learning environment at the centre of the programme. Girls of a similar age can come to a health discussion with different experiences. One may already have spoken about menstruation at home. Another may still be looking for the words to ask her first question. Both deserve clear information and control over what they choose to share. That principle shaped the purpose of the Yola engagement. The goal was for girls to build their knowledge of menstrual and personal hygiene while feeling able to take part on their own terms. Empowerment can be as practical as knowing how to describe a concern, deciding whom to approach and feeling comfortable enough to start the conversation.",
      "A commitment to girls' well-being in Adamawa: Through the Yola programme, YAGYDI continued its work in Adamawa State to bring health education closer to young people. The session reflected a belief that guides our work with girls: they deserve access to health information early enough to use it in their daily lives. For YAGYDI, that is what we mean when we say informed girls are empowered girls. It matters in ordinary moments, when a girl recognises what is happening to her body, knows where she can turn and feels able to ask for what she needs."
    ],
    // TODO: replace with real content
    // registrationUrl: "https://tally.so/r/XXXXXX",
  },
  {
    slug: "placeholder-blog-1",
    title: "Walking against diabetes in Ilorin: A participant's perspective from University Road",
    excerpt: "On Saturday, 21 November 2026, a participant living with diabetes walked with us along University of Ilorin Road in Tanke, Ilorin. Along the way, they shared their experience with us. That conversation is part of the story we want to share from the YAGYDI Walk Against Diabetes.",
    category: "Blog",
    date: "2026-11-21",
    image: "/images/post3.png",
    author: "YAGYDI TEAM",
    body: [
      "[From a week online to a walk in Tanke: The Young and Gifted Youth Development Initiative (YAGYDI) began its online diabetes awareness campaign on 14 November. Until 20 November, people could take part from wherever they were by sharing the campaign's posts. On 21 November, the campaign continued in person along University of Ilorin Road. Both parts of the campaign mattered. Someone sharing a post from home could start a conversation in a family group or among friends. Those who joined the walk in Tanke had a chance to speak and listen face to face. It was during one of those conversations that our participant chose to share their experience.",
      "Hearing from someone who lives with diabetes: For us as organisers, the walk had a date, a route and an end. For a participant who lives with diabetes, the subject of the campaign is part of ordinary life long after the walk is over. That difference matters when we decide whose voice gets space in the story. As you look through the faces from University Road, we invite you to pause at the interview and listen. Give the participant room to speak for themselves. You might hear something that stays with you the next time a friend, relative or colleague chooses to talk about their own health. To everyone who joined us in Tanke, volunteered on the day or shared a post from home, thank you. You helped bring this conversation into our community. To the participant who chose to speak with us along the way, thank you for trusting us with your words. What is one thing you’re taking away from their words?",
    ],
  },
  // {
  //   slug: "placeholder-news-2",
  //   title: "[News title 2]",
  //   excerpt: "[TODO: replace with a second news excerpt. This is not published news.]",
  //   category: "News",
  //   date: "2026-07-01",
  //   imageLabel: "[Image coming soon]",
  //   author: "[Author name]",
  //   body: [
  //     "[TODO: replace with the first paragraph of a second news piece.]",
  //     "[TODO: replace with a second paragraph before this is treated as news.]",
  //   ],
  // },
  // {
  //   slug: "placeholder-story-2",
  //   title: "[Story title 2]",
  //   excerpt: "[TODO: replace with a second story excerpt. This is not a participant story.]",
  //   category: "Story",
  //   date: "2026-06-01",
  //   imageLabel: "[Image coming soon]",
  //   author: "[Author name]",
  //   body: [
  //     "[TODO: replace with the first paragraph of a second story.]",
  //     "[TODO: replace with a second paragraph once the story is real and consented.]",
  //   ],
  // },
] as const satisfies readonly Post[];

export function getPostsByDate(): Post[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getLatestPosts(count = 3): Post[] {
  return getPostsByDate().slice(0, count);
}

export function getFeaturedPost(): Post {
  const [featured] = getPostsByDate();
  if (!featured) {
    throw new Error("posts.ts needs at least one post.");
  }
  return featured;
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
