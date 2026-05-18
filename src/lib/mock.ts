export type MockUser = {
  username: string;
  display_name: string;
  bio: string;
  website: string | null;
  base_followers: number;
  base_following: number;
};

export type MockPost = {
  id: number;
  username: string;
  kind: "idea" | "update";
  body: string;
  project: string | null;
  link: string | null;
  created_at: number;
};

const NOW = Date.UTC(2026, 4, 18, 22, 0, 0);
const m = (n: number) => NOW - n * 60_000;
const h = (n: number) => NOW - n * 3_600_000;
const d = (n: number) => NOW - n * 86_400_000;

export const MOCK_USERS: MockUser[] = [
  {
    username: "ada",
    display_name: "Ada",
    bio: "Building Knit, a visual programming environment for makers. Notation as a tool of thought.",
    website: "https://knit.dev",
    base_followers: 1284,
    base_following: 87,
  },
  {
    username: "theo",
    display_name: "Theo",
    bio: "Solo dev. Slow blogging app called Postcard. Long walks, longer essays.",
    website: "https://postcard.app",
    base_followers: 642,
    base_following: 132,
  },
  {
    username: "mira",
    display_name: "Mira",
    bio: "Designer turned builder. Working on Looplet — no-code animations for the web.",
    website: "https://looplet.co",
    base_followers: 893,
    base_following: 201,
  },
  {
    username: "sam",
    display_name: "Sam",
    bio: "Hardware + software. Currently: Tone, a tiny standalone synth that fits in your pocket.",
    website: "https://tonebox.studio",
    base_followers: 2104,
    base_following: 64,
  },
  {
    username: "raya",
    display_name: "Raya",
    bio: "Climate tech, weird shaders, occasional zines. Quietly shipping.",
    website: null,
    base_followers: 421,
    base_following: 95,
  },
];

export const MOCK_POSTS: MockPost[] = [
  {
    id: 1001,
    username: "ada",
    kind: "update",
    body: "Knit 0.2 is out. You can now drag any value out of a running program and pin it to a sticky note. Live-updates as the program re-runs. It feels like a new sense.",
    project: "Knit",
    link: "https://knit.dev/changelog/0.2",
    created_at: h(2),
  },
  {
    id: 1002,
    username: "ada",
    kind: "idea",
    body: "What if every error message had a 'show me the moment this went wrong' button that scrubbed the program back in time to the exact frame? Stack traces are a deeply broken UI.",
    project: null,
    link: null,
    created_at: h(11),
  },
  {
    id: 1003,
    username: "mira",
    kind: "update",
    body: "Spent the day on the curve editor for Looplet. The trick was treating bezier handles as little physics objects with springiness — feels miles better than the snappy version.",
    project: "Looplet",
    link: null,
    created_at: h(4),
  },
  {
    id: 1004,
    username: "sam",
    kind: "update",
    body: "First PCB revision of Tone arrived from JLC this morning. Three of four channels work; one channel has a ground loop I need to chase. Soldering corner is a disaster. Worth it.",
    project: "Tone",
    link: "https://tonebox.studio/devlog/03",
    created_at: h(7),
  },
  {
    id: 1005,
    username: "sam",
    kind: "idea",
    body: "Synth UIs are stuck pretending to be 1970s hardware. What would a synth look like if it grew up on a touch screen and assumed gestures from day one?",
    project: null,
    link: null,
    created_at: d(1),
  },
  {
    id: 1006,
    username: "theo",
    kind: "update",
    body: "Postcard now supports scheduled posts. Wrote four for the next two weeks so I can stop posting in bursts and start posting at the speed of writing.",
    project: "Postcard",
    link: null,
    created_at: h(20),
  },
  {
    id: 1007,
    username: "theo",
    kind: "idea",
    body: "A 'slow' RSS reader that only shows you new posts once a day, at 7am, in the order they were published. No infinite scroll, no algorithm, no notifications. Just a quiet morning paper.",
    project: null,
    link: null,
    created_at: d(2),
  },
  {
    id: 1008,
    username: "raya",
    kind: "update",
    body: "Got the worldwide power-grid carbon-intensity feed rendering as a slowly rotating globe with shader-based gradient bands. Looks like weather. Might actually be useful.",
    project: "atlas",
    link: "https://raya.dev/atlas",
    created_at: h(14),
  },
  {
    id: 1009,
    username: "raya",
    kind: "idea",
    body: "Idea: a 'this is the dirtiest hour of the week to run your dishwasher' notification. Tiny nudge. Should be a 100-line iOS shortcut, not a startup.",
    project: null,
    link: null,
    created_at: d(3),
  },
  {
    id: 1010,
    username: "ada",
    kind: "update",
    body: "Refactored Knit's evaluator into a small state machine. 600 lines became 220. The simplification keeps surfacing bugs that were hiding in complexity.",
    project: "Knit",
    link: null,
    created_at: d(2),
  },
  {
    id: 1011,
    username: "mira",
    kind: "idea",
    body: "Easing curves should be named after the feeling they evoke, not the math. 'Confident', 'unsure', 'eager', 'reluctant'. Designers would actually remember which one to use.",
    project: null,
    link: null,
    created_at: d(1),
  },
  {
    id: 1012,
    username: "theo",
    kind: "update",
    body: "Migrated Postcard's storage from sqlite to a single JSON file behind a write-ahead log. Postcard is small. The simplification is freeing.",
    project: "Postcard",
    link: null,
    created_at: d(4),
  },
  {
    id: 1013,
    username: "sam",
    kind: "update",
    body: "Tone now boots in 80ms from cold. Got it down by deferring the display init until after the audio engine. The first note you hear arrives before the screen lights up. Magic.",
    project: "Tone",
    link: null,
    created_at: d(3),
  },
  {
    id: 1014,
    username: "mira",
    kind: "update",
    body: "Shipped a teeny update: Looplet now exports to Lottie. People kept asking. The integration took 90 minutes, the testing took two days.",
    project: "Looplet",
    link: "https://looplet.co/blog/lottie",
    created_at: d(5),
  },
  {
    id: 1015,
    username: "raya",
    kind: "update",
    body: "Wrote a small zine about the things you learn building hardware as a software person. Mostly: respect the analog world.",
    project: null,
    link: "https://raya.dev/zines/analog",
    created_at: d(6),
  },
];

export function findMockUser(username: string): MockUser | null {
  return MOCK_USERS.find((u) => u.username === username) ?? null;
}

export function mockPostsByUser(username: string): MockPost[] {
  return MOCK_POSTS.filter((p) => p.username === username);
}

export function mockPostCount(username: string): number {
  return MOCK_POSTS.reduce(
    (n, p) => (p.username === username ? n + 1 : n),
    0,
  );
}
