import seoMetadata from "./data/seoMetadata.json";

export interface ShapedBlock {
  id: string;
  num: string;
  title: string;
  description: string;
  longerNote: string;
  imageUrl: string;
  imageAlt: string;
}

export interface RabbitHoleTopic {
  topic: string;
  note: string;
}

export interface NoReasonActivity {
  activity: string;
  note: string;
}

export interface JournalEntry {
  id: string;
  time: string;
  thought: string;
  context?: string;
}

export interface LifeBelief {
  statement: string;
  meaning: string;
}

export interface EnjoyingItem {
  label: string;
  value: string;
  type: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  published?: boolean;
  schemaType?: "SoftwareApplication" | "WebApplication" | "WebSite" | "CreativeWork";
  applicationCategory?: string;
  operatingSystem?: string;
  summary: string;
  metaDescription?: string;
  altText?: string;
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  createdAt?: number;
}

export const SITE_CONFIG = seoMetadata.site;

export const SHAPED_BY_DATA: ShapedBlock[] = [
  {
    id: "vizag",
    num: "01",
    title: "Vizag",
    description: "The city where I grew up. The place that keeps pulling me back.",
    longerNote:
      "The ocean has a way of quieting constant mental chatter. Vizag is the foundation of who I am—slow mornings, sea breeze, and the calm space that teaches you to observe before reacting.",
    imageUrl: "/images/editorial/shaped-vizag.webp",
    imageAlt: "Early morning sunlight and calm waves along the Visakhapatnam coastline",
  },
  {
    id: "bangalore",
    num: "02",
    title: "Bangalore",
    description: "The city that changed the way I think, learn, and communicate.",
    longerNote:
      "Bangalore trades idle comfort for active intent. It put me in rooms with founders and builders who don't wait for permission before testing an idea.",
    imageUrl: "/images/editorial/shaped-bangalore.webp",
    imageAlt: "Morning sunlight filtering through tree canopies over a quiet Bangalore street",
  },
  {
    id: "movies",
    num: "03",
    title: "Movies",
    description: "Not for box-office numbers or fan wars. For stories, emotion, and craft.",
    longerNote:
      "Great films are condensed human philosophy. Watching framing, pacing, and editing taught me how stories hold attention—which directly shapes how I think about brand building.",
    imageUrl: "/images/editorial/shaped-movies.webp",
    imageAlt: "Quiet cinema hall illuminated by a warm projector beam before a screening",
  },
  {
    id: "podcasts",
    num: "04",
    title: "Podcasts",
    description: "Some conversations teach more than classrooms ever can.",
    longerNote:
      "Listening closely to unscripted, long-form conversations between operators and builders offers honest mentorship that textbooks rarely capture.",
    imageUrl: "/images/editorial/shaped-podcasts.webp",
    imageAlt: "Intimate studio table with microphone, notebook, and warm lamp light",
  },
  {
    id: "startups",
    num: "05",
    title: "Startups",
    description: "Real challenges, real growth, and curious people.",
    longerNote:
      "Building forces you to strip away ego, test assumptions against real users, and surround yourself with people who enjoy figuring things out together.",
    imageUrl: "/images/editorial/shaped-startups.webp",
    imageAlt: "Sunlit wooden worktable with sketches in an open notebook and morning coffee",
  },
];

export const RABBIT_HOLE_TOPICS: RabbitHoleTopic[] = [
  {
    topic: "Startups",
    note: "I like startups because they force you to stop assuming and start doing. An idea sounds amazing in your head until the market gives its opinion.",
  },
  {
    topic: "Branding",
    note: "Why do people stand in line for one brand and completely ignore another? That question has probably occupied too much space in my brain.",
  },
  {
    topic: "Business Psychology",
    note: "I'm fascinated by why people buy things they don't need, trust strangers on the internet, and stay loyal to certain brands for years.",
  },
  {
    topic: "Money",
    note: "I'm not obsessed with money. I'm curious about how people think about it, chase it, spend it, and sometimes lose themselves because of its sway.",
  },
  {
    topic: "Books",
    note: "I started reading recently. Turns out books are like borrowing someone else's brain for a few hours.",
  },
  {
    topic: "AI",
    note: "AI feels like one of those rare technologies that changes how people work, think, and build. I'm still exploring how far it can go.",
  },
  {
    topic: "Communities",
    note: "Some communities change careers. Some change lives. I'm curious why certain groups help people grow faster than others.",
  },
  {
    topic: "Human Behaviour",
    note: "The more I observe people, the more I realize logic rarely wins. Emotions quietly run most of the show.",
  },
  {
    topic: "Storytelling",
    note: "Facts inform people. Stories move them. That's why I keep coming back to storytelling.",
  },
  {
    topic: "Nikhil Kamath",
    note: "Not just because he's successful. Because the way he thinks, asks questions, and approaches conversations makes me curious.",
  },
  {
    topic: "Elon Musk",
    note: "Not everything he does is right. But the scale at which he thinks is something I find fascinating.",
  },
  {
    topic: "Ratan Tata",
    note: "A reminder that business success and kindness can exist together.",
  },
  {
    topic: "Ideas",
    note: "I genuinely believe a single idea can change the direction of someone's life.",
  },
  {
    topic: "Growth",
    note: "Growth is rarely dramatic. Most of the time it looks like repeating small things for a very long time.",
  },
];

export const NO_REASON_ITEMS: NoReasonActivity[] = [
  {
    activity: "I design.",
    note: "Exploring balance, typography, and rhythm just for the satisfaction of getting a layout right.",
  },
  {
    activity: "I edit photos.",
    note: "Playing with warmth, light, and grain to give everyday snapshots a quieter mood.",
  },
  {
    activity: "I edit videos.",
    note: "Cutting pace, sound, and visual frames until a short sequence feels alive.",
  },
  {
    activity: "I click photos.",
    note: "Catching brief moments of morning light or people caught up in their own thoughts.",
  },
  {
    activity: "I shoot videos.",
    note: "Framing quiet streets and everyday movement to see what stories emerge without dialogue.",
  },
  {
    activity: "I experiment with AI tools.",
    note: "Testing what new models actually understand, where they break, and how they change workflows.",
  },
  {
    activity: "I build random things.",
    note: "Putting together small software experiments just to see if an idea works.",
  },
  {
    activity: "I follow curiosities.",
    note: "Chasing unexpected links, deep-dive histories, and everyday patterns in how businesses behave.",
  },
];

export const CURRENT_CHAPTER_NOTE = {
  paragraph1:
    "Right now I'm learning through work, building things on the side, making mistakes, asking questions, and trying to understand how businesses actually grow.",
  paragraph2:
    "At the same time, I'm preparing for my own entrepreneurship journey. Nothing flashy. Just learning, building, and moving forward every day.",
  details: [
    "Experimenting with growth models and distribution.",
    "Learning from mistakes and quiet everyday observations.",
    "Figuring out how ideas, craft, and business fit together.",
  ],
  quote: "The entrepreneurship journey starts before the company does.",
  closing: "And mine has already begun.",
  focusHeading: "Preparing in public, quietly.",
  focusCaption: "Learning through real work, small side projects, and patient market observation.",
};

export const CURIO_THOUGHTS: string[] = [
  "How funding really works.",
  "How communities change people.",
  "How great companies are built.",
  "How Nikhil Kamath thinks.",
  "Why some ideas spread.",
  "What makes people trust brands.",
  "Why some people start and others wait.",
  "Was the generative AI wave of 2022 planned—or did it catch everyone off guard?",
];

export const LATE_NIGHT_THOUGHTS: JournalEntry[] = [
  {
    id: "lnt-1",
    time: "23:40",
    thought: "Why do people remember feelings more than facts?",
    context:
      "You can explain product details clearly, yet people usually remember how an experience made them feel. Logic justifies decisions after emotion has already pointed the way.",
  },
  {
    id: "lnt-2",
    time: "00:15",
    thought: "Can curiosity become a way of living?",
    context:
      "When you stop treating every question as a test to pass and start following it out of genuine interest, there is very little failure—only signal and learning.",
  },
  {
    id: "lnt-3",
    time: "01:30",
    thought: "Why does consistency quietly beat talent?",
    context:
      "Talent tends to show up in bursts. Consistency is built into daily habits. Showing up steadily almost always outperforms rare flashes of brilliance.",
  },
  {
    id: "lnt-4",
    time: "02:10",
    thought: "What separates thinkers from builders?",
    context:
      "Willingness to look imperfect early on. Builders share rough drafts and learn in public, while over-polishing keeps ideas trapped safely inside your head.",
  },
  {
    id: "lnt-5",
    time: "02:45",
    thought: "Why do some conversations stay with us forever?",
    context:
      "It is rarely about clever vocabulary. It is that rare moment of shared wavelength where both people notice the world in a surprisingly similar way.",
  },
  {
    id: "lnt-6",
    time: "03:15",
    thought: "When someone is gone, why can't we truly recreate their presence?",
    context:
      "Even if we preserve someone's words or voice, we still miss the timing of their pauses, expressions, and quiet habits—the unspoken rhythm of a person.",
  },
  {
    id: "lnt-7",
    time: "03:40",
    thought: "Why do overthinkers often spot risks fastest in business?",
    context:
      "An analytical mind that naturally plays out every edge case becomes a real advantage once channeled—it catches structural bottlenecks weeks before others notice them.",
  },
];

export const LIFE_BELIEFS: LifeBelief[] = [
  {
    statement: "I'd rather build something useful than something impressive.",
    meaning:
      "Impressive designs win quick praise. Useful tools quietly earn a place in someone's daily routine.",
  },
  {
    statement: "Good conversations can change the direction of a day.",
    meaning:
      "One honest hour with someone on your wavelength can clear weeks of creative fog and reframe how you see a problem.",
  },
  {
    statement: "Curiosity has taught me more than any classroom.",
    meaning:
      "Classrooms hand out pre-packaged answers. Curiosity forces you to ask better questions and learn first-hand.",
  },
  {
    statement: "The best ideas usually start small.",
    meaning:
      "Overblown plans often stall under their own weight. Starting with a clear sketch, a simple build, or a single conversation creates real momentum.",
  },
  {
    statement: "Create more than you consume.",
    meaning:
      "In an era of endless feeds and passive scrolling, making things—even small ones—keeps your mind sharp and grounded.",
  },
  {
    statement: "Be kind.",
    meaning:
      "Everyone carries an unseen weight. Moving through life with patience and warmth costs little and leaves a lasting mark.",
  },
  {
    statement: "Stay curious.",
    meaning:
      "The moment you assume you already know everything, learning stops. Keeping an open mind keeps life interesting.",
  },
  {
    statement: "Keep learning.",
    meaning:
      "Understanding compounds quietly. Small daily observations add up to clearer judgment over time.",
  },
  {
    statement: "Kam Karo.",
    meaning:
      "Do the work. A simple reminder to stop overthinking the blueprint, wait less for perfect timing, and begin.",
  },
];

export const CURRENTLY_ENJOYING_ITEMS: EnjoyingItem[] = [
  {
    label: "Reading",
    value: "Unseen: The Untold Story of Deepinder Goyal",
    type: "Book",
  },
  {
    label: "Listening",
    value: "WTF Podcasts (Nikhil Kamath & builders)",
    type: "Podcast",
  },
  {
    label: "Watching",
    value: "Classic cinema & story-driven movies",
    type: "Cinema",
  },
  {
    label: "Exploring",
    value: "Next-generation generative AI tools",
    type: "Technology",
  },
  {
    label: "Building",
    value: "My own entrepreneurship journey",
    type: "Venture",
  },
  {
    label: "Meeting",
    value: "Thoughtful, genuinely curious people",
    type: "People",
  },
];

export const PROJECTS_DATA: Project[] = seoMetadata.projects as Project[];

export const PUBLISHED_PROJECTS_DATA: Project[] = PROJECTS_DATA.filter(
  (project) => project.published !== false
);
