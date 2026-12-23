export const siteUrl = 'https://pauldoho.com'

export const portfolioData = {
  personal: {
    name: "Paul Doho",
    role: "Software Engineer at Goldman Sachs",
    location: "London, UK",
    headline: "I build backend services in Go and the platforms that put AI tools in engineers’ hands.",
    intro: "I'm on Goldman's AI Enablement team, working on Go services and Kubernetes. Before that I rebuilt a failing notification system and helped run the firm's developer portal. Outside work I build software I use every week, including a bot that wins London's midnight tennis-court race.",
    email: "pauldoho@outlook.com",
    linkedin: "https://www.linkedin.com/in/paul-doho-702b82200/",
    github: "https://github.com/pdd27673",
    resume: "https://raw.githubusercontent.com/pdd27673/pdd27673/main/2026_PDD_Resume.pdf",
  },
  proof: [
    { value: "15% → <0.5%", label: "notification failures under heavy load, after I moved delivery to a queue" },
    { value: "16k+", label: "monthly users on the developer portal I help build" },
    { value: "64%", label: "cut in delivery time through GitLab CI/CD" },
  ],
  flagship: {
    title: "The midnight court race",
    summary: "London's best tennis courts are released at midnight and gone within seconds. I built a bot that books them while I sleep. The hard part is knowing whether you really hold a court when the booking site is failing under load.",
    stats: [
      { value: "16", label: "courts booked with nobody watching" },
      { value: "11", label: "of them the contested 7 PM weekday slot" },
      { value: "~226", label: "tests, mostly on the failure paths" },
    ],
    statsPeriod: "Booking figures cover mid-May to early July 2026.",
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
      description: "Watches London court availability every 10 minutes and alerts people by Telegram or email when a slot they want opens up. Live, with a dashboard and per-venue watches.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
      url: "https://timefor10s.com",
      github: "https://github.com/pdd27673/10s-site",
      cover: "time-for-tennis",
    },
    {
      title: "systemap",
      note: "Open-source contributor",
      description: "A tool where a coding agent maps a codebase and a checker keeps the map honest. My three merged pull requests added TypeScript support, tested on seven repos including zod, hono and nest, fixed import resolution, and made drift ordering respect the chosen AI provider.",
      technologies: ["Python", "TypeScript", "tree-sitter"],
      url: "https://0xfauzi.github.io/systemap/map/",
      github: "https://github.com/0xfauzi/systemap/pulls?q=is%3Apr+author%3Apdd27673+is%3Amerged",
      cover: "systemap",
    },
  ],
  moreProjects: [
    { title: "Tennis Booker", description: "Go REST API with JWT auth, a React dashboard and a Python scraper", url: "https://github.com/pdd27673/tennis-booker" },
    { title: "Wada Palette Archive", description: "all 348 palettes from Sanzo Wada's Dictionary of Color Combinations", url: "https://adocc.pages.dev/" },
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
