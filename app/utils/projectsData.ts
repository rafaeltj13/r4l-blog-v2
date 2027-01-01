export interface ProjectScreenshot {
  src: string;
  /** Translation key describing the view, shared across projects. */
  view: 'landing' | 'mobile' | 'dark' | 'examDate' | 'meta' | 'posts' | 'categorySettings' | 'categories' | 'search' | 'categoryPicker' | 'signIn' | 'idle' | 'connected' | 'routes' | 'optimize';
  portrait?: boolean;
  /** Desktop app window: shown whole, centered on the gallery background, without a device frame. */
  window?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  /** Optional: side projects without a public remote (e.g. dodoro) omit this. */
  githubUrl?: string;
  homepage?: string;
  /**
   * Optional screenshot path served from `public/` (e.g. "/images/projects/dodoro.png").
   * Shown on hover on the homepage personal projects section, or as a
   * thumbnail beside the text on touch devices.
   */
  image?: string;
  /** Square app icon served from `public/`, shown beside the name on the homepage. */
  icon?: string;
  screenshots?: ProjectScreenshot[];
  createdAt: string;
  language: string;
  open_issues_count: number;
  updated_at: string;
  visibility?: 'Public' | 'Private';
}

export const projectsData: Project[] = [
  {
    id: "dodoro",
    name: "dodoro",
    description: `dodoro is a study platform for Brazilian public exams (concursos) built around a question-mining methodology.
    It organizes the daily routine into solving questions, creating flashcards from mistakes and reviewing them with consistency across Sprint phases.`,
    technologies: ["Vue.js", "Nuxt.js", "TypeScript", "oRPC", "Drizzle", "Cloudflare D1", "Better-Auth", "Tailwind CSS", "DaisyUI"],
    homepage: "https://dodoro.app",
    icon: "/images/projects/icons/dodoro.webp",
    image: "/images/projects/dodoro.png",
    screenshots: [
      { src: "/images/projects/dodoro.png", view: 'landing' },
      { src: "/images/projects/dodoro-mobile.webp", view: 'mobile', portrait: true },
      { src: "/images/projects/dodoro-dark.webp", view: 'dark' },
      { src: "/images/projects/dodoro-exam-date.webp", view: 'examDate' },
    ],
    createdAt: "2026-09-24",
    language: "Nuxt",
    open_issues_count: 0,
    updated_at: "2026-09-25T12:00:00Z",
    visibility: "Private"
  },
  {
    id: "d2brain",
    name: "D2Brain",
    description: `D2Brain is a platform where Dota 2 players can share ideas and thoughts about the game. With the help
    of AI (BrainBot assistant), it offers features like summarization and idea generation, plus payments and automated smoke tests.`,
    technologies: ["Vue.js", "Nuxt.js", "TypeScript", "Hono", "Cloudflare Workers", "Drizzle", "oRPC", "AI SDK", "Stripe"],
    homepage: "https://d2brain.space",
    icon: "/images/projects/icons/d2brain.svg",
    image: "/images/projects/d2brain.png",
    screenshots: [
      { src: "/images/projects/d2brain.png", view: 'landing' },
      { src: "/images/projects/d2brain-mobile.webp", view: 'mobile', portrait: true },
      { src: "/images/projects/d2brain-dark.webp", view: 'dark' },
      { src: "/images/projects/d2brain-meta.webp", view: 'meta' },
    ],
    createdAt: "2026-05-01",
    language: "Nuxt",
    open_issues_count: 0,
    updated_at: "2026-09-20T12:00:00Z",
    visibility: "Private"
  },
  {
    id: "r4l-nolag",
    name: "noLag",
    description: `noLag is a one-button desktop app that lowers Dota 2 ping from Brazil to Europe. It sends only Valve's European relay traffic
    through my own WireGuard servers so it crosses the EllaLink cable from Fortaleza to Lisbon instead of detouring through the US, and keeps the tunnel on only when it beats the direct route.
    It also fixes bufferbloat with CAKE traffic shaping and unlocks with a paid d2brain.space plan.`,
    technologies: ["Rust", "GPUI", "WireGuard", "NetworkManager", "Linux"],
    icon: "/images/projects/icons/r4l-nolag.svg",
    image: "/images/projects/r4l-nolag-connected.webp",
    screenshots: [
      { src: "/images/projects/r4l-nolag-connected.webp", view: 'connected', window: true },
      { src: "/images/projects/r4l-nolag-routes.webp", view: 'routes', window: true },
      { src: "/images/projects/r4l-nolag-idle.webp", view: 'idle', window: true },
      { src: "/images/projects/r4l-nolag-optimize.webp", view: 'optimize', window: true },
      { src: "/images/projects/r4l-nolag-login.webp", view: 'signIn', window: true },
    ],
    createdAt: "2026-11-11",
    language: "Rust",
    open_issues_count: 0,
    updated_at: "2026-11-13T11:20:01-03:00",
    visibility: "Private"
  },
  {
    id: "r4l-launcher",
    name: "r4l.launcher",
    description: `r4l.launcher is my personal Android launcher, a fork of Murine Launcher and AOSP Launcher3. It adds optional offline
    app categories with swipe navigation, a bottom drawer search that opens above the keyboard, and a charcoal and violet R4L identity.`,
    technologies: ["Kotlin", "Java", "Android", "Launcher3"],
    githubUrl: "https://github.com/rafaeltj13/r4l.launcher",
    image: "/images/projects/r4l-launcher-categories.webp",
    screenshots: [
      { src: "/images/projects/r4l-launcher-categories.webp", view: 'categories', portrait: true },
      { src: "/images/projects/r4l-launcher-settings.webp", view: 'categorySettings', portrait: true },
      { src: "/images/projects/r4l-launcher-search.webp", view: 'search', portrait: true },
      { src: "/images/projects/r4l-launcher-category-picker.webp", view: 'categoryPicker', portrait: true },
    ],
    createdAt: "2026-10-20",
    language: "Kotlin",
    open_issues_count: 0,
    updated_at: "2026-10-27T16:04:45Z",
    visibility: "Public"
  },
  {
    id: "r4l-blog-v2",
    name: "r4l.blog",
    description: `This is the second version of my blog, initially created with the intent to finally have a project that I can finish and be proud of. Since most of the work
    was already done in the first version, I decided to use it as a starting point and improve it with new features and use other tecnologies.`,
    technologies: ["Vue.js", "Nuxt.js", "TypeScript", "Tailwind CSS", "DaisyUI", "OpenAI"],
    githubUrl: "https://github.com/rafaeltj13/r4l-blog-v2",
    homepage: "https://r4l-blog-v2.vercel.app",
    image: "/images/projects/r4l-blog-v2.png",
    screenshots: [
      { src: "/images/projects/r4l-blog-v2.png", view: 'landing' },
      { src: "/images/projects/r4l-blog-v2-mobile.webp", view: 'mobile', portrait: true },
      { src: "/images/projects/r4l-blog-v2-dark.webp", view: 'dark' },
      { src: "/images/projects/r4l-blog-v2-posts.webp", view: 'posts' },
    ],
    createdAt: "2026-01-05",
    language: "Nuxt",
    open_issues_count: 0,
    updated_at: "2026-01-12T14:16:46Z",
    visibility: "Public"
  },
  {
    id: "pandora",
    name: "Pandora",
    description: `Pandora is a native Android app that brings my productivity services into one place, with no backend of its own. Tasks live as
    Google Calendar events, and the Development tab manages GitHub issues across my repositories.`,
    technologies: ["Kotlin", "Jetpack Compose", "Material 3", "Android", "Google Calendar", "GitHub API"],
    githubUrl: "https://github.com/rafaeltj13/Pandora",
    createdAt: "2026-10-10",
    language: "Kotlin",
    open_issues_count: 0,
    updated_at: "2026-10-20T20:47:36Z",
    visibility: "Public"
  },
  {
    id: "hooperz",
    name: "Hooperz",
    description: `Hooperz is a browser game inspired in the TJGoal project I've worked some years prior, but with a different context. A basketball 
      game where the player needs to score to contribute with the team community to win games.`,
    technologies: ["Vue.js", "Nuxt.js", "TypeScript", "Tailwind CSS", "Shadcn-vue", "Supabase"],
    githubUrl: "https://github.com/rafaeltj13/hooperz",
    homepage: "https://hooperz.vercel.app",
    createdAt: "2024-12-01",
    language: "Nuxt",
    open_issues_count: 0,
    updated_at: "2025-10-01T14:16:46Z",
    visibility: "Private"
  },
  {
    id: "blog",
    name: "R4L Blog",
    description: `The main idea to create a blog was simple: Work on a project start to finish. I've been working in big side projects that eventually
    got too big and hard to finish. I wanted to create something with a clear goal and archive it.`,
    technologies: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/rafaeltj13/blog",
    homepage: "https://blog-weld-two-55.vercel.app",
    createdAt: "2025-01-26",
    language: "Next",
    open_issues_count: 0,
    updated_at: "2025-06-04T12:51:23Z",
    visibility: "Public"
  },
  {
    id: "dota2brain",
    name: "Dota 2 Brain",
    description: `Dota 2 Brain is a project with the main goal of extracting ideas from the game into a text base format. There's a lot of video content
    related to this game but when playing it gets really hard to watch something. Text can be helpful to have a better understanding of the game and 
    its mechanics and timings.`,
    technologies: ["Vue.js", "Nuxt.js", "Supabase"],
    githubUrl: "https://github.com/rafaeltj13/dota2brain",
    createdAt: "2024-10-04",
    language: "Nuxt",
    open_issues_count: 0,
    updated_at: "2024-10-28T12:40:30Z",
    visibility: "Public"
  },
  {
    id: "rpg",
    name: "RPG",
    description: `This is a attempt of a RPG game in a browser using only web dev concepts. I always wanted to create games but I still felt like
    I can improve as a web developer, so I tried to match both concepts.`,
    technologies: ["Vue.js", "Nuxt.js", "TypeScript", "Supabase"],
    githubUrl: "https://github.com/rafaeltj13/rpg",
    createdAt: "2024-04-21",
    language: "Nuxt",
    open_issues_count: 0,
    updated_at: "2024-08-29T22:38:02Z",
    visibility: "Public"
  },
  {
    id: "luana-beauty",
    name: "Luana Beauty",
    description: `This is a project created for my girlfriend Luana. It's a beauty service landing page and appointment management system.`,
    technologies: ["Vue.js", "Nuxt.js", "Tailwind CSS"],
    githubUrl: "https://github.com/rafaeltj13/LuanaBeauty",
    homepage: "https://luana-beauty.vercel.app",
    createdAt: "2023-12-06",
    language: "Nuxt",
    open_issues_count: 0,
    updated_at: "2024-07-09T14:52:57Z",
    visibility: "Public"
  },
  {
    id: "tj-goal",
    name: "TJGoal",
    description: `This is a browser game where the player needs to score to contribute with the team community to win games. It is heavily inspired by the game BRGol, a game
    I've played when I was a kid.`,
    technologies: ["Vue.js", "Nuxt.js", "Supabase", "Tailwind CSS"],
    githubUrl: "https://github.com/rafaeltj13/TJGoal",
    homepage: "https://tj-goal.vercel.app",
    createdAt: "2023-04-18",
    language: "Nuxt",
    open_issues_count: 1,
    updated_at: "2023-12-14T16:42:45Z",
    visibility: "Public"
  }
];
