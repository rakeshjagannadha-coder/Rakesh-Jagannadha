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
  // People and human behaviour
  "Why do some people naturally make you feel comfortable, even when you've just met them?",
  "How much of our personality is actually ours, and how much have we picked up from the people around us?",
  "Why do we sometimes understand other people's problems better than our own?",
  "What makes someone really interesting to talk to?",
  "Why do people remember how someone made them feel more than what they actually said?",

  // Business and entrepreneurship
  "Why do some really simple ideas turn into huge businesses?",
  "What makes people trust a new brand enough to spend their money on it?",
  "How do people spot a good opportunity before everyone else starts talking about it?",
  "Why do some businesses grow by solving small, everyday problems rather than inventing something completely new?",
  "What's the real difference between someone who just has an idea and someone who actually goes out and builds it?",

  // Money and decision-making
  "Why does making more money not always make people feel secure?",
  "How much of the way we handle money comes from how we grew up?",
  "Is building wealth more about how much you earn or how consistently you make good decisions?",
  "Why do people often spend more just to look successful than to actually become financially free?",
  "What if we saw money just as a tool, instead of a scorecard for success?",

  // Branding, creativity and marketing
  "Why do we feel attached to some brands when their products are basically the same as everyone else's?",
  "Can a good story really make an average product feel special?",
  "What makes a design feel timeless while another feels outdated in just a few years?",
  "Why do some ideas stick in your head long after you forget where you heard them?",
  "Is great marketing really about convincing people, or about understanding them better?",

  // Technology, AI and the future
  "If AI gets really good at creating things, what will still make human creativity special?",
  "Will technology eventually give us more time to live, or just more things to do?",
  "What happens when machines can do almost everything except understand what actually matters to us?",
  "Are we using technology to become more capable, or becoming dependent on it to think for us?",
  "What does the future of work look like when curiosity becomes more valuable than knowing everything?",

  // Creativity, culture and everyday observations
  "Why do some photos make you feel something even when nothing big is happening in them?",
  "Why does a random movie scene stick with us for years, even if we forget the rest of the film?",
  "What makes a place feel memorable: the place itself or the people and moments connected to it?",
  "Why do some of our best ideas arrive when we're doing absolutely nothing?",
  "How many cool things are happening around us every day that we simply never stop to notice?",
];

export const LATE_NIGHT_THOUGHTS: JournalEntry[] = [
  {
    id: "lnt-1",
    time: "23:40",
    thought:
      "Sometimes I wonder if I'm actually moving towards the life I imagine, or just getting better at imagining it.",
  },
  {
    id: "lnt-2",
    time: "00:05",
    thought:
      "I don't think I want to be known by everyone. I want to build something that means something to someone.",
  },
  {
    id: "lnt-3",
    time: "00:22",
    thought:
      "I don't have everything figured out, and honestly, that's okay. There's still a lot I want to learn and experience.",
  },
  {
    id: "lnt-4",
    time: "00:48",
    thought:
      "Sometimes I feel like we spend so much time planning for the future that we forget to actually enjoy right now.",
  },
  {
    id: "lnt-5",
    time: "01:12",
    thought:
      "It's crazy how one small idea, if you actually take it seriously, can turn into something way bigger than you first thought.",
  },
  {
    id: "lnt-6",
    time: "01:30",
    thought:
      "I sometimes wonder how different my life would be if I had made a few different decisions.",
  },
  {
    id: "lnt-7",
    time: "01:43",
    thought:
      "Money matters, freedom matters. I just hope I don't get so caught up chasing goals that I forget to actually live.",
  },
  {
    id: "lnt-8",
    time: "01:58",
    thought:
      "Some conversations stay with me longer than entire days. I think the right people can change the way you see things without even trying.",
  },
  {
    id: "lnt-9",
    time: "02:14",
    thought:
      "I don't want to spend my entire life doing things just because that's what people are expected to do.",
  },
  {
    id: "lnt-10",
    time: "02:32",
    thought:
      "Maybe growing up is just realising that nobody really has it all figured out. Most people are just getting better at figuring things out as they go.",
  },
  {
    id: "lnt-11",
    time: "02:51",
    thought:
      "It's a pretty good feeling to make something that didn't exist yesterday—a small app, a design, or even just a rough idea.",
  },
  {
    id: "lnt-12",
    time: "03:10",
    thought:
      "Sometimes I wish I could pause time, not because I'm unhappy, but because there are moments I know I'll want to remember later.",
  },
  {
    id: "lnt-13",
    time: "03:28",
    thought:
      "I wonder if the little quirks that make us different are actually the things we should lean into more.",
  },
  {
    id: "lnt-14",
    time: "03:46",
    thought:
      "Maybe the best part isn't having the whole path mapped out—it's seeing how you change while trying things.",
  },
  {
    id: "lnt-15",
    time: "04:08",
    thought:
      "I hope I don't outgrow the part of me that started all this just out of curiosity and a bunch of random ideas.",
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
