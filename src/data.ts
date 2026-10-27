export interface ShapedBlock {
  id: string;
  num: string;
  title: string;
  description: string;
  longerNote?: string;
  imageSeed: string; // for high-quality ambient imagery representing each
}

export interface RabbitHoleTopic {
  topic: string;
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

export interface Project {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  createdAt?: number;
}

export const SHAPED_BY_DATA: ShapedBlock[] = [
  {
    id: "vizag",
    num: "01",
    title: "Vizag",
    description: "The city where I grew up. The place that keeps pulling me back.",
    longerNote: "The ocean has a way of silencing constant mental chatter. Vizag represents the foundation of who I am—the slow mornings, the salty sea breeze, and the calm space that teaches you how to start observing before responding.",
    imageSeed: "coast"
  },
  {
    id: "bangalore",
    num: "02",
    title: "Bangalore",
    description: "The city that changed the way I think, learn, and communicate.",
    longerNote: "Entering Bangalore is like plugging directly into the grid. It trades idle comfort for active intent. It brought me into rooms with founders, builders, and high-agency minds who do not wait for permission to create.",
    imageSeed: "city"
  },
  {
    id: "movies",
    num: "03",
    title: "Movies",
    description: "Not for collections. Not for fan wars. For stories, emotions, and lessons hidden inside them.",
    longerNote: "Far beyond mere distraction, classic films are condensed human philosophy. Watching close-ups, pacing, and editing taught me about framing stories—which directly informs how I understand brand building.",
    imageSeed: "cinematic"
  },
  {
    id: "podcasts",
    num: "04",
    title: "Podcasts",
    description: "Some conversations teach more than classrooms ever can.",
    longerNote: "Being a silent observer of unscripted, 3-hour dialogues between compound operators and builders offers a level of raw, practical mentorship that standard academics can never match.",
    imageSeed: "studio"
  },
  {
    id: "startups",
    num: "05",
    title: "Startups",
    description: "Real Challenges, Real Growth, Like Minded People.",
    longerNote: "Building is the closest thing we have to magic in the economic world. Startups force you to strip away ego, test theories against cold hard reality, and find high-agency companions who embrace the struggle.",
    imageSeed: "workspace"
  }
];

export const RABBIT_HOLE_TOPICS: RabbitHoleTopic[] = [
  {
    topic: "Startups",
    note: "I like startups because they force you to stop assuming and start doing. An idea sounds amazing in your head until the market gives its opinion."
  },
  {
    topic: "Branding",
    note: "Why do people stand in line for one brand and completely ignore another? That question has probably occupied too much space in my brain."
  },
  {
    topic: "Business Psychology",
    note: "I'm fascinated by why people buy things they don't need, trust strangers on the internet, and stay loyal to certain brands for years."
  },
  {
    topic: "Money",
    note: "I'm not obsessed with money. I'm curious about how people think about it, chase it, spend it, and sometimes lose themselves because of its sway."
  },
  {
    topic: "Books",
    note: "I started reading recently. Turns out books are like borrowing someone else's brain for a few hours."
  },
  {
    topic: "AI",
    note: "AI feels like one of those rare technologies that changes how people work, think, and build. I'm still exploring how far it can go."
  },
  {
    topic: "Communities",
    note: "Some communities change careers. Some change lives. I'm curious why certain groups help people grow slower or faster than others."
  },
  {
    topic: "Human Behaviour",
    note: "The more I observe people, the more I realize logic rarely wins. Emotions quietly run most of the show."
  },
  {
    topic: "Storytelling",
    note: "Facts inform people. Stories move them. That's why I keep coming back to storytelling."
  },
  {
    topic: "Nikhil Kamath",
    note: "Not because he's successful. Because the way he thinks, asks questions, and approaches conversations makes me curious."
  },
  {
    topic: "Elon Musk",
    note: "Not everything he does is right. But the scale at which he thinks is something I find fascinating."
  },
  {
    topic: "Ratan Tata",
    note: "A reminder that business success and kindness can exist together."
  },
  {
    topic: "Ideas",
    note: "I genuinely believe a single idea can change the direction of someone's life."
  },
  {
    topic: "Growth",
    note: "Growth is rarely dramatic. Most of the time it looks like repeating small things for a very long time."
  }
];

export const NO_REASON_ITEMS: string[] = [
  "I design.",
  "I edit photos.",
  "I edit videos.",
  "I click photos.",
  "I shoot videos.",
  "I experiment with AI tools.",
  "I build random things.",
  "I follow curiosities."
];

export const CURRENT_CHAPTER_NOTE = {
  paragraph1: "Right now I'm learning through work, building things on the side, making mistakes, asking questions, and trying to understand how businesses actually grow.",
  paragraph2: "At the same time, I'm preparing for my own entrepreneurship journey. Nothing flashy. Just learning, building, and moving forward every day.",
  details: [
    "Still experimenting with growth models.",
    "Still learning from mistakes and quiet observations.",
    "Still figuring out how pieces fit together."
  ],
  quote: "The entrepreneurship journey starts before the company does.",
  closing: "And mine has already begun.",
  targetLaunch: "Target launch: 2026."
};

export const CURIO_THOUGHTS: string[] = [
  "How funding really works.",
  "How communities change people.",
  "How great companies are built.",
  "How Nikhil Kamath thinks.",
  "Why some ideas spread.",
  "What makes people trust brands.",
  "Why some people start and others wait.",
  "Generative AI launching in 2022 is a plan?"
];

export const LATE_NIGHT_THOUGHTS: JournalEntry[] = [
  {
    id: "lnt-1",
    time: "23:40",
    thought: "Why do people remember feelings more than facts?",
    context: "You can explain product metrics perfectly, but a customer will always buy because of a feeling of validation or peace. We are feeling machines that think, not thinking machines that feel."
  },
  {
    id: "lnt-2",
    time: "00:15",
    thought: "Can curiosity become a lifestyle?",
    context: "When you stop viewing questions as problems to solve, and start treating them as paths to wander, your entire attitude changes. There's no failure, only input."
  },
  {
    id: "lnt-3",
    time: "01:30",
    thought: "Why does consistency quietly beat talent?",
    context: "Talent operates on sprints of passion. Consistency operates on system standards. A B-plus execution done 300 days a year crushes an A-plus spark done once a quarter."
  },
  {
    id: "lnt-4",
    time: "02:10",
    thought: "What separates thinkers from builders?",
    context: "Slight embarrassment. Builders are willing to look foolish during the early iterations. Thinkers keep polishing the sketch in their heads where it can never be critiqued."
  },
  {
    id: "lnt-5",
    time: "02:45",
    thought: "Why do some conversations stay with us forever?",
    context: "It is never the vocabulary used. It is that rare, fleeting state of shared wavelength where both parties feel completely understood in their observations of the world."
  },
  {
    id: "lnt-6",
    time: "03:15",
    thought: "When someone dies, why can't we recreate them again?",
    context: "Even if we copy their data and voice, we miss the specific, beautiful timing of their silences. It is the pauses, the hesitation, and physical presence we truly love."
  },
  {
    id: "lnt-7",
    time: "03:40",
    thought: "I believe overthinkers will analyze anything fast in businesses?",
    context: "An analytical mind that processes all possible failure modes at 3:00 AM becomes a magnificent asset if focused. They foresee structural bottlenecks weeks before others do."
  }
];

export const LIFE_BELIEFS: LifeBelief[] = [
  {
    statement: "I'd rather build something useful than something impressive.",
    meaning: "Impressive designs gain awards. Useful things become part of a person's morning routine. One satisfies the ego; the other feeds the craft."
  },
  {
    statement: "Good conversations can change the direction of a day.",
    meaning: "A single hour with someone on your native wavelength can lift weeks of creative stagnation and reframe your primary challenge entirely."
  },
  {
    statement: "Curiosity has taught me more than any classroom.",
    meaning: "Classrooms feed you pre-digested answers. Curiosity forces you to ask your own questions and scrape your knees searching for the truth."
  },
  {
    statement: "The best ideas usually start small.",
    meaning: "Gigantic blueprints often die under their own weight. Begin with a single paragraph, a single mockup, a single customer, and let them grow."
  },
  {
    statement: "Create more than you consume.",
    meaning: "In a world of infinite scrolling and hyper-optimized feeds, keeping your output ratio higher than input is the ultimate form of creative agency."
  },
  {
    statement: "Be kind.",
    meaning: "Everyone is hiding a complex, unspoken battle. Moving through the world with grace and patience costs nothing and leaves a lasting trace."
  },
  {
    statement: "Stay curious.",
    meaning: "The moment you believe you have fully figured out life or business, you stop learning. Retain the humble wonder of an absolute beginner."
  },
  {
    statement: "Keep learning.",
    meaning: "Knowledge is compound interest. Small, daily increments of understanding build an unshakeable perspective over a decade."
  },
  {
    statement: "Kam Karo.",
    meaning: "A quiet, simple reminder. Stop discussing the blueprints, stop waiting for the perfect alignment, stop overthinking: just get to work."
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "aura",
    title: "AURA",
    summary: "AURA is a premium web-based music player designed for immersive listening, combining local music, YouTube, and Audius in one unified experience. It features a custom audio studio with a 10-band EQ, spatial audio, reverb, real-time visualizations, curated soundscapes, and Listen Together rooms - bringing the power of a personal music studio into the browser.",
    imageUrl: "/assets/aistudio/AURA_Studio_in_Purple_Light_0886c57b.png",
    liveUrl: "https://auramusicstudio.vercel.app/",
    createdAt: 1787035000000
  },
  {
    id: "derma-ai",
    title: "Derma AI",
    summary: "An AI-powered dermatology and trichology experience that analyzes skin and hair through multi-angle photos, identifies visible concerns, and turns them into personalized, budget-conscious care routines. Designed with a clean clinical interface, DermaAI combines AI analysis, visual skin mapping, lifestyle insights, product recommendations, and daily AM/PM rituals into one private, easy-to-understand experience.",
    imageUrl: "https://lh3.googleusercontent.com/d/1A56lgiQBjPtMlTxsdGkhTIZcF4XBmOtk",
    githubUrl: "https://github.com/rakeshjagganadh/Derma-AI",
    createdAt: 1786711663000
  },
  {
    id: "proj-1787032777218-zijo",
    title: "Signal",
    summary: "Signal is a personal AI-powered daily intelligence app I built to stay updated on the topics I care about without getting overwhelmed by endless news. It curates 15–20 high-signal updates across areas like technology, startups, AI, design, and global trends, presenting them through a focused, swipe-based briefing experience designed for quick daily consumption.",
    imageUrl: "https://lh3.googleusercontent.com/d/1Dhx7EB6-BBFWNUrAkn1PxHri99lXOdse",
    createdAt: 1787032777218
  },
  {
    id: "proj-1787032921072-kil0",
    title: "Name Your Brand",
    summary: "Name Your Brand is an AI-powered branding platform that helps turn business ideas into complete brand concepts from unique names and visual identities to a creative canvas for refining and shaping the final direction.",
    imageUrl: "https://lh3.googleusercontent.com/d/1hzjEhKyGaNc5uw_UHXXynRetZdm62erk",
    githubUrl: "https://github.com/rakeshjagannadha/Name-Your-Brand",
    createdAt: 1787032921072
  },
  {
    id: "proj-1787033082601-i2o9",
    title: "Chill Bro",
    summary: "Chill Bro is a fun, real-time multiplayer cinema quiz where friends compete across English, Hindi, and Telugu movies. Players answer timed questions, use hints, climb leaderboards, and enjoy a casual game-night experience together, with Draw & Guess also available as a beta mode.",
    imageUrl: "https://lh3.googleusercontent.com/d/1uh1oT0bgpk5XPsB6wh6f2Hs9FQUwrpi9",
    githubUrl: "https://github.com/rakeshjagganadh/Chill-Bro",
    createdAt: 1787033082601
  },
  {
    id: "proj-1787033140232-1j9p",
    title: "Neeru",
    summary: "Neeru is a simple, minimal personal hydration companion designed to help me build a consistent water-drinking habit. It sends gentle reminders to drink water, lets me quickly log each intake, and tracks daily hydration against my personal goal.\n\nThe app also keeps a complete hydration history, with weekly and monthly insights, progress tracking, and analytics to help me understand my consistency over time.",
    imageUrl: "https://lh3.googleusercontent.com/d/1TDao650_aruQAiKnKaPiD517RFu1F-Pc",
    createdAt: 1787033140232
  },
  {
    id: "proj-1787033387128-01df",
    title: "Riddle Room",
    summary: "Riddle Room is a fun, multiplayer web game where friends come together to solve timed riddles, compete for points, and see who can think fastest. Players can create or join private rooms, use hints, track team progress, and climb the leaderboard.\n\nWith Discord integration, friends can stay connected while playing, making it more than just a quiz.",
    imageUrl: "https://lh3.googleusercontent.com/d/1CQ997bA60VV5JEAYf4CAv-CKwibf4Qa1",
    githubUrl: "https://github.com/rakeshjagganadh/Riddle-Room",
    createdAt: 1787033387128
  },
  {
    id: "proj-1787034513715-9vup",
    title: "India Connect",
    summary: "IndiaConnect is a unified citizen directory that brings verified Indian government portals into one simple platform, helping users quickly find the right official link and access government services without confusion.",
    imageUrl: "https://lh3.googleusercontent.com/d/1ZTXRlDepqT1wkVyyxU8Tkdb16uDsFySl",
    githubUrl: "https://github.com/rakeshjagganadh/India-Connect",
    createdAt: 1787034513715
  }
];
