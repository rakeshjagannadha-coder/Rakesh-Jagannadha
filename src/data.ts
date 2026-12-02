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
    description: "The city where I grew up. The place I still call home.",
    longerNote:
      "I've always liked being around the sea. There's something about the breeze, the sound of the waves and the slower mornings that I enjoy. No matter where I go, Vizag will always feel like home.",
    imageUrl: "/images/editorial/shaped-vizag.webp",
    imageAlt: "Morning sunlight and waves along the Visakhapatnam beach",
  },
  {
    id: "bangalore",
    num: "02",
    title: "Bangalore",
    description: "The city that pushed me out of my comfort zone and changed how I look at work and life.",
    longerNote:
      "Bangalore introduced me to a different kind of people and ideas. I met people building things, trying new ideas and figuring things out as they went. Being around them changed how I think about work, business and what I want to do.",
    imageUrl: "/images/editorial/shaped-bangalore.webp",
    imageAlt: "Morning light through trees on a quiet Bangalore street",
  },
  {
    id: "movies",
    num: "03",
    title: "Movies",
    description: "I enjoy movies for the stories, the emotions and all the little details.",
    longerNote:
      "I love noticing the little things in movies. A camera angle, the background music, a scene that stays with you or even the way a story is told. Sometimes I end up thinking about those details more than the movie itself.",
    imageUrl: "/images/editorial/shaped-movies.webp",
    imageAlt: "Inside a quiet movie theatre with the projector beam lit before a film",
  },
  {
    id: "podcasts",
    num: "04",
    title: "Podcasts",
    description: "Some conversations leave you thinking long after they've ended.",
    longerNote:
      "I enjoy listening to people talk about their experiences, mistakes, ideas and the things they've learned along the way. Sometimes one conversation gives me more to think about than hours of scrolling.",
    imageUrl: "/images/editorial/shaped-podcasts.webp",
    imageAlt: "A microphone, notebook and warm lamp on a podcast studio table",
  },
  {
    id: "startups",
    num: "05",
    title: "Startups",
    description: "I like the energy of people trying to build something from scratch.",
    longerNote:
      "What interests me about startups is how people take an idea and try to make it work in the real world. There are so many things to figure out, and I enjoy learning about that process.",
    imageUrl: "/images/editorial/shaped-startups.webp",
    imageAlt: "A wooden desk in morning light with rough sketches in a notebook and coffee",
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
    note: "I keep thinking about why people buy things they don't need, trust strangers online, and stay loyal to certain brands for years.",
  },
  {
    topic: "Money",
    note: "I'm not obsessed with money. I'm curious about how people think about it, chase it, spend it, and sometimes lose themselves because of it.",
  },
  {
    topic: "Books",
    note: "I started reading recently. Turns out books are like borrowing someone else's brain for a few hours.",
  },
  {
    topic: "AI",
    note: "AI is changing how people work, think and build things. I'm still playing around with it and seeing where it goes.",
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
    note: "Facts give you information, sure, but stories are what actually stick with people. That's why I love noticing how a good story is told.",
  },
  {
    topic: "Nikhil Kamath",
    note: "I like listening to him not just because he's successful, but because of how he asks questions and thinks through conversations.",
  },
  {
    topic: "Elon Musk",
    note: "I don't agree with everything he does, obviously, but the scale at which he thinks is hard to ignore.",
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
    note: "I open a design tool with no particular plan and start trying things until something looks right.",
  },
  {
    activity: "I edit photos.",
    note: "I like playing around with light, colours and tones. Sometimes an ordinary photo just needs a little adjustment.",
  },
  {
    activity: "I edit videos.",
    note: "Trying different cuts, music and transitions until the video feels right.",
  },
  {
    activity: "I click photos.",
    note: "I enjoy taking pictures of small things I notice. Sometimes it's the light, sometimes a place or just a random moment.",
  },
  {
    activity: "I shoot videos.",
    note: "Recording little moments, places and things that catch my attention.",
  },
  {
    activity: "I experiment with AI tools.",
    note: "There's always a new tool to try. I like testing what it can do and seeing where it gets things wrong.",
  },
  {
    activity: "I build random things.",
    note: "Sometimes an idea pops into my head and I just want to see if I can build it.",
  },
  {
    activity: "I follow curiosities.",
    note: "I start looking something up and somehow end up reading about five completely different things.",
  },
];

export const CURRENT_CHAPTER_NOTE = {
  paragraph1:
    "Right now, I'm learning a lot through work, trying out new ideas, building little things on the side and figuring out what works and what doesn't.",
  paragraph2:
    "I'm also thinking seriously about what I want to build in the future. There's still a lot I need to learn, and I'm okay with that. For now, I'm taking things one step at a time.",
  details: [
    "Trying to understand how businesses find customers and grow.",
    "Learning from people, mistakes and everyday experiences.",
    "Exploring how design, ideas and business come together.",
  ],
  quote: "You don't have to have everything figured out before you start.",
  closing: "I'm learning as I go.",
  focusHeading: "Figuring things out as I go.",
  focusCaption: "Learning, working on ideas and trying to understand how things work in the real world.",
};

export const CURIO_THOUGHTS: string[] = [
  "Why do people trust a stranger's recommendation more than a brand's own advertisement?",
  "How do some people turn a simple idea into a business worth billions?",
  "Why do certain conversations stay in your head for days?",
  "What makes one brand feel special when another sells almost the same thing?",
  "How much of our personality comes from the people we spend time with?",
  "Why do some people take the first step while others keep waiting for the perfect time?",
  "Can a really good design make something feel more valuable than it actually is?",
  "How do communities change the way people think?",
  "Why do some ideas spread like crazy while better ideas go unnoticed?",
  "How do people know when it's the right time to take a risk?",
  "Why do we remember how someone made us feel more than what they actually said?",
  "What makes a small business turn into a brand people genuinely love?",
  "How much of what we call good taste is actually influenced by what we see around us?",
  "Why do some founders seem to spot opportunities everywhere?",
  "Can a good story make us care about something we didn't know existed?",
  "How do people build wealth without letting money become their entire life?",
  "Why do some products become part of our daily routine without us even noticing?",
  "What makes certain people so interesting to listen to?",
  "How do great companies keep coming up with ideas after they've already succeeded?",
  "Why do we sometimes understand strangers better than people we know?",
  "What makes a movie scene stay with us long after the credits?",
  "How do people build trust with thousands of customers they've never met?",
  "Why does consistency beat talent so often?",
  "What would happen if more people actually acted on the ideas they keep thinking about?",
];

export const LATE_NIGHT_THOUGHTS: JournalEntry[] = [
  {
    id: "lnt-1",
    time: "23:32",
    thought: "What if we could copy a person's thoughts into another human brain?",
  },
  {
    id: "lnt-2",
    time: "23:45",
    thought: "If we cloned ourselves, would the clone think it's the original?",
  },
  {
    id: "lnt-3",
    time: "23:58",
    thought: "What if déjà vu is just a memory from another version of our life?",
  },
  {
    id: "lnt-4",
    time: "00:11",
    thought: "Was the sudden AI explosion in 2022 really as unexpected as it looked?",
  },
  {
    id: "lnt-5",
    time: "00:24",
    thought: "What if we're living inside a simulation and the creators are just watching?",
  },
  {
    id: "lnt-6",
    time: "00:37",
    thought: "If I met myself from ten years in the future, would I even believe it's me?",
  },
  {
    id: "lnt-7",
    time: "00:49",
    thought:
      "Could we ever bring someone back using their memories, voice and personality? Would that really be them?",
  },
  {
    id: "lnt-8",
    time: "01:02",
    thought:
      "What if dreams are stories our brains create using things we haven't noticed while awake?",
  },
  {
    id: "lnt-9",
    time: "01:14",
    thought:
      "Somewhere in the universe, could another version of Earth exist with a completely different history?",
  },
  {
    id: "lnt-10",
    time: "01:26",
    thought:
      "If our brain creates our reality, how do we know we're experiencing the same world as everyone else?",
  },
  {
    id: "lnt-11",
    time: "01:39",
    thought: "What if every decision we don't make creates a different version of our life?",
  },
  {
    id: "lnt-12",
    time: "01:51",
    thought: "Could a machine ever have a thought that even its creators can't understand?",
  },
  {
    id: "lnt-13",
    time: "02:04",
    thought: "If time travel becomes possible, why hasn't anyone visited us yet?",
  },
  {
    id: "lnt-14",
    time: "02:16",
    thought:
      "What if the universe is not expanding into anything? What exactly is it expanding into?",
  },
  {
    id: "lnt-15",
    time: "02:29",
    thought:
      "Can two people have the exact same thought at the exact same moment without ever knowing?",
  },
  {
    id: "lnt-16",
    time: "02:41",
    thought:
      "If we could pause time for everyone except ourselves, how long before we'd go crazy?",
  },
  {
    id: "lnt-17",
    time: "02:53",
    thought:
      "What if memories aren't as accurate as we think, and we're just remembering the last version we created?",
  },
  {
    id: "lnt-18",
    time: "03:06",
    thought: "Could we one day send a dream to someone else and let them experience it?",
  },
  {
    id: "lnt-19",
    time: "03:18",
    thought: "If aliens are watching Earth, are we the interesting species or just background noise?",
  },
  {
    id: "lnt-20",
    time: "03:31",
    thought: "What if the internet is slowly becoming a second version of human memory?",
  },
  {
    id: "lnt-21",
    time: "03:43",
    thought: "If a perfect digital copy of me existed, who would get to use my identity?",
  },
  {
    id: "lnt-22",
    time: "03:55",
    thought:
      "Could there be colours that human eyes have never seen and our brains can't even imagine?",
  },
  {
    id: "lnt-23",
    time: "04:07",
    thought:
      "What if the feeling that someone is watching us is sometimes our brain noticing something before we do?",
  },
  {
    id: "lnt-24",
    time: "04:19",
    thought:
      "If we could know exactly how and when our lives would end, would we live differently?",
  },
];

export const MIDNIGHT_FRAGMENTS: string[] = [
  "What if?",
  "Maybe someday.",
  "Funny how time passes.",
  "Some things make sense later.",
  "I wonder where that idea came from.",
  "Not everything needs an answer.",
];

export const LIFE_BELIEFS: LifeBelief[] = [
  {
    statement: "I'd rather build something useful than something impressive.",
    meaning:
      "Something doesn't have to look fancy to be useful. If it genuinely makes someone's day a bit easier, that's worth doing.",
  },
  {
    statement: "Good conversations can change the direction of a day.",
    meaning:
      "I've had conversations with people that made me look at things differently. Sometimes all it takes is talking to the right person.",
  },
  {
    statement: "Curiosity has taught me more than any classroom.",
    meaning:
      "A lot of the things I've learned started with a random question and a little bit of searching.",
  },
  {
    statement: "The best ideas usually start small.",
    meaning:
      "Most ideas don't arrive as a perfect plan. Sometimes you just start with one small thought and see where it goes.",
  },
  {
    statement: "Create more than you consume.",
    meaning:
      "I spend plenty of time watching and reading things. But I also want to keep making things of my own, even if they're small.",
  },
  {
    statement: "Be kind.",
    meaning:
      "You never really know what someone else is going through. Being kind costs very little.",
  },
  {
    statement: "Stay curious.",
    meaning:
      "I don't want to reach a point where I stop asking questions or trying to understand new things.",
  },
  {
    statement: "Keep learning.",
    meaning:
      "There's always something new to learn, even from things you think you already understand.",
  },
  {
    statement: "Kam Karo.",
    meaning:
      "Less overthinking. More doing. Sometimes you just have to start.",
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
    value: "Good movies and classic cinema",
    type: "Cinema",
  },
  {
    label: "Exploring",
    value: "New AI tools and experiments",
    type: "Technology",
  },
  {
    label: "Building",
    value: "Working toward building my own business",
    type: "Venture",
  },
  {
    label: "Meeting",
    value: "Interesting and curious people",
    type: "People",
  },
];

export const PROJECTS_DATA: Project[] = seoMetadata.projects as Project[];

export const PUBLISHED_PROJECTS_DATA: Project[] = PROJECTS_DATA.filter(
  (project) => project.published !== false
);
