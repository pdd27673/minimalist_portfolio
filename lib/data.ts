export const siteUrl = 'https://pauldoho.com'

/** A homepage project card. To add one, add an entry and a 4:3 screenshot. */
export interface Project {
  title: string
  /** Shown beside the title when the project is not the owner's own. */
  note?: string
  description: string
  technologies: readonly string[]
  url: string
  /** Code, or the owner's pull requests when `note` is set. Leave out if private. */
  github?: string
  /** 4:3 screenshot in public/, see scripts/capture-projects.mjs. */
  image: string
  imageAlt: string
  /** Flat panel colour, a muted tint of the app's own palette. */
  tint: string
}

export const portfolioData = {
  personal: {
    name: "Paul Doho",
    role: "Software Engineer at Goldman Sachs",
    location: "London, UK",
    headline: "I build backend services in Go and the platforms that put AI tools in engineers’ hands.",
    intro: "I build backend services in Go and the platforms that put AI tools in engineers’ hands. I’m on the firm’s AI Enablement team; before that I redesigned a failing notification system and helped rebuild the internal developer portal.",
    email: "pauldoho@outlook.com",
    linkedin: "https://www.linkedin.com/in/paul-doho-702b82200/",
    github: "https://github.com/pdd27673",
    resume: "https://raw.githubusercontent.com/pdd27673/pdd27673/main/2026_PDD_Resume.pdf",
  },
  proof: [
    { value: "15k+", label: "engineers with access to the AI tools my team deploys" },
    { value: "16k+", label: "monthly users on the developer portal I help build" },
    { value: "64%", label: "cut in delivery time with GitLab CI/CD" },
  ],
  flagship: {
    title: "Unkillable",
    tagline: "A crash-proof workflow engine in Go",
    summary: "Five servers share each job. Kill them, cut the network, lose a reply, and try to make them pay twice. Switch off a safeguard and they will, and the page shows you why. The real Go code runs in your browser.",
    // From docs/sweep.json in the unkillable repo.
    stats: [
      { value: "1,000,000", label: "simulated runs" },
      { value: "11,085,319", label: "faults injected" },
      { value: "0", label: "jobs lost or done twice" },
    ],
    statsNote: "Simulation results from the last recorded test sweep, not production use.",
    technologies: ["Go", "Raft", "WebAssembly"],
    url: "https://unkillable-tau.vercel.app",
    github: "https://github.com/pdd27673/unkillable",
    walkthrough: "https://github.com/pdd27673/unkillable/blob/main/docs/WALKTHROUGH.md",
    image: "/projects/unkillable.webp",
    imageAlt: "The Unkillable demo: five numbered servers on a blue tennis court, just after server 1 died while asking the club for a court",
  },
  courtBot: {
    heading: "The bot behind it",
    origin: "Unkillable began with a question from this bot: the reply never came, so did it happen? The bot has its own code and does not run on the engine.",
    title: "The midnight court race",
    summary: "London's best tennis courts are released at midnight and gone within seconds. I built a bot that books them while I sleep. The hard part is knowing whether you really hold a court when the booking site is failing under load.",
    stats: [
      { value: "69", label: "courts booked at midnight" },
      { value: "37", label: "of them the contested 7 PM weekday slot" },
      { value: "4.6s", label: "fastest booking after midnight" },
    ],
    statsPeriod: "6 May to 13 December 2026. The bot has 616 automated tests.",
    technologies: ["TypeScript", "Node.js", "Playwright", "SQLite", "Stripe", "Telegram"],
    href: "/winning-the-midnight-court-race",
  },
  experience: [
    {
      company: "Goldman Sachs",
      role: "Software Engineer II (Associate)",
      location: "London, UK",
      dateRange: "Jan 2025 – Present",
      achievements: [
        "On the AI Enablement team, work on the Go services behind the firm's internal AI developer platform, and deploy and run it on Kubernetes (AWS EKS)",
        "Owned the first rollout of a coding agent inside a regulated network: approved models, managed settings, integrations and security restrictions",
        "Redesigned a Teams notification system around Amazon SQS, with retries, dead-letter queues and delivery monitoring; failures under heavy load fell from about 15% to under 0.5%",
        "Built a retrieval-based (RAG) system that audits the quality of internal technical documents",
      ]
    },
    {
      company: "Goldman Sachs",
      role: "Software Engineer (Analyst)",
      location: "Salt Lake City, UT, USA",
      dateRange: "Jan 2022 – Dec 2024",
      achievements: [
        "Helped rebuild the internal developer portal: 4,500+ pages, 16,000+ monthly users and 1M+ monthly page views",
        "Cut delivery time by 64% with GitLab CI/CD, saving teams about 4 hours of manual work a week",
        "Built REST APIs and AWS services behind React and TypeScript front ends",
      ]
    },
    {
      company: "Excetra Lab",
      role: "AI/ML Engineer (freelance)",
      location: "London, UK",
      dateRange: "Mar 2025 – Aug 2026",
      achievements: [
        "Helped launch a small AI consultancy; built document-search (RAG) systems and FastAPI services in Python",
      ]
    }
  ],
  education: {
    institution: "California State University, Northridge",
    degree: "BSc Computer Science",
    dateRange: "2018 – 2021",
  },
  projects: [
    {
      title: "Time for Tennis",
      description: "Watches London court availability every 10 minutes and alerts people by Telegram or email when a slot they want opens up.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
      url: "https://timefor10s.com",
      github: "https://github.com/pdd27673/10s-site",
      image: "/projects/time-for-tennis.webp",
      imageAlt: "Court availability by hour for London parks, with free slots in green and booked ones in red",
      tint: "#a9c7b2",
    },
    {
      title: "WikiRoute Arena",
      description: "Race recorded runs by AI models across Wikipedia using only links, then see how every route compares with the shortest one found.",
      technologies: ["React", "TypeScript", "Node.js", "SQLite"],
      url: "https://wikiroute-production.up.railway.app/?arena",
      image: "/projects/wikiroute-arena.webp",
      imageAlt: "Finish of a recorded race from Ketchup to Black hole: each AI model's route is a coloured line, and a dotted line marks a shortest route",
      tint: "#a8bcc6",
    },
    {
      title: "systemap",
      note: "Open-source contributor",
      description: "A tool where a coding agent maps a codebase and a checker keeps the map honest; my three merged pull requests added TypeScript support, fixed import resolution and made drift ordering respect the chosen AI provider.",
      technologies: ["Python", "TypeScript", "tree-sitter"],
      url: "https://0xfauzi.github.io/systemap/map/",
      github: "https://github.com/0xfauzi/systemap/pulls?q=is%3Apr+author%3Apdd27673+is%3Amerged",
      image: "/projects/systemap.webp",
      imageAlt: "Map of systemap's own components, with the flows into its command line lit in red",
      tint: "#d3bcb4",
    },
    {
      title: "Wada Palette Archive",
      description: "All 348 palettes from Sanzo Wada's Dictionary of Color Combinations.",
      technologies: ["JavaScript", "HTML", "CSS"],
      url: "https://adocc.pages.dev/",
      github: "https://github.com/pdd27673/misc-projects/tree/wada-palette-archive",
      image: "/projects/wada-palette-archive.webp",
      imageAlt: "Grid of numbered two-colour palettes with their colour names, under a search box and filters",
      tint: "#cdb99b",
    },
  ] as readonly Project[],
  moreProjects: [
    { title: "Tennis Booker", description: "Go REST API with JWT auth, a React dashboard and a Python scraper", url: "https://github.com/pdd27673/tennis-booker" },
    { title: "Terra", description: "French and English property marketplace for Côte d'Ivoire, in progress", url: null },
    { title: "Xgridz", description: "disability assessment app for special education", url: "https://github.com/pdd27673/Xgridz" },
  ],
  skills: [
    { group: "Languages", items: ["TypeScript", "Go", "Python", "SQL", "Java"] },
    { group: "Platform", items: ["AWS (EKS, ECS, Lambda, SQS, DynamoDB)", "Kubernetes", "Docker", "Terraform", "GitLab CI/CD"] },
    { group: "Data and AI", items: ["PostgreSQL", "MongoDB", "Redis", "SQLite", "RAG", "Agent tooling", "MCP"] },
    { group: "Web and APIs", items: ["React", "Next.js", "Node.js", "FastAPI"] },
    { group: "Running it", items: ["Prometheus", "Grafana", "Datadog", "Playwright"] },
  ],
  writings: [
    { title: "Winning the Midnight Court Race", date: "June 2026", url: "/winning-the-midnight-court-race" },
    { title: "Building a React Microsoft Teams App: What We Learned", date: "January 2026", url: "/building-react-teams-app" },
    { title: "On Starting Out, Learning the Flow", date: "December 2024", url: "/on-starting-out" },
  ],
  interests: [
    {
      title: "Socialism",
      icon: "Users",
      description: "I'm interested in exploring socialist theory and its various interpretations—from democratic socialism to more radical approaches. The ideas around collective ownership, worker rights, and economic democracy resonate with me. I'm particularly drawn to understanding how these principles can be applied in modern contexts and what they mean for building more equitable societies."
    },
    {
      title: "Tennis",
      icon: "Circle",
      description: "Tennis combines physical endurance with mental strategy in a way that's uniquely challenging. I appreciate the physical aspect of the sport and the mental strategy required to win a point. I also like challenges, and tennis provides a lot of them."
    },
    {
      title: "Vinyls",
      icon: "Disc",
      description: "There's something special about the ritual of playing vinyl records—the tactile experience of handling the record, placing it on the turntable, hearing that warm, analog sound and being transported to another time and place. I enjoy collecting records across genres. One my favorite latest addition is 'Debi Tirar Mas Fotos' by Bad Bunny."
    },
    {
      title: "Cooking",
      icon: "ChefHat",
      description: "Cooking is my way of expressing creativity and showing love. I enjoy trying out new recipes and sharing them with my family and friends. It's a way to connect with others through shared meals and create a sense of community."
    },
    {
      title: "Fashion",
      icon: "Shirt",
      description: "I enjoy fashion as a form of self-expression—the way an outfit can shift how you carry yourself and how the right pieces come together. I like paying attention to fit, fabric, and silhouette, and building a wardrobe that feels considered rather than trend-chasing."
    },
  ]
} as const
