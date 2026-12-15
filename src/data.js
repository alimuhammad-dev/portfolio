export const profile = {
  github: "https://github.com/alimuhammad-dev",
  linkedin: "https://www.linkedin.com/in/ali-muhammad-saeed",
  email: "hnz.syed001@gmail.com",
};

export const navigationSections = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const projectCategories = ["Frontend", "Backend", "Full-Stack", "AI & Automation"];

export const projects = [
  {
    title: "Cafe Management System",
    category: "Full-Stack",
    status: "Repository",
    type: "cafe",
    description: "RestaurantOS connects table-side QR ordering to kitchen tickets, waiter requests and checkout across multiple restaurants.",
    stack: ["Next.js", "TypeScript", "SQLite", "Prisma"],
    features: ["Independent guest sessions per table", "Kitchen display with item-level status", "Separate staff and restaurant-owner workflows"],
    lesson: "Coordinating guest orders and kitchen updates across restaurant roles.",
    url: `${profile.github}/Cafe-Management-System`,
  },
  {
    title: "Inventory Management System",
    category: "Full-Stack",
    status: "Repository",
    type: "inventory",
    description: "InventoryOS gives retail and wholesale vendors a catalog and stock workspace backed by tenant-isolated PostgreSQL data.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
    features: ["Organization-specific catalogs and SKUs", "Warehouse stock transfers and purchase and sales orders", "PostgreSQL row-level security"],
    lesson: "Keeping each vendor's catalog isolated across the API and database.",
    url: `${profile.github}/Inventory-Management-System`,
  },
  {
    title: "PACEFORM Sports Drink",
    category: "Frontend",
    status: "Brand concept",
    screenshot: {
      url: new URL("../assets/paceform-preview.jpg", import.meta.url).href,
      alt: "PACEFORM’s lime-green sports drink bottle on a floodlit running track",
    },
    description: "A sports drink launch site with a 3D product story that takes visitors from the bottle to the pour across seven scroll-driven chapters.",
    stack: ["React", "TypeScript", "React Three Fiber", "GSAP", "Vite"],
    features: [
      "Original 3D bottle and packaging with three selectable flavors",
      "Scroll-controlled bottle exploration and a reversible pour",
      "Keyboard navigation, reduced-motion support and static fallbacks for WebGL",
    ],
    lesson: "Keeping an interactive product story accessible across input methods and rendering capabilities.",
    url: `${profile.github}/sports-drink`,
    linkLabel: "View private GitHub repository",
  },
  {
    title: "BrewOS",
    category: "Frontend",
    status: "In progress",
    screenshot: {
      url: new URL("../assets/brewos-preview.jpg", import.meta.url).href,
      alt: "BrewOS’s exploded espresso machine with the portafilter and steam wand labeled",
    },
    description: "A coffee-platform landing page with an interactive 3D espresso machine and a simulated ordering flow.",
    stack: ["Next.js", "TypeScript", "Three.js", "GSAP"],
    features: [
      "Scroll-driven espresso-machine sequence with an exploded view",
      "Animated espresso pour and interactive ordering demo",
      "Sample order activity and intelligence dashboard preview",
    ],
    lesson: "Combining scroll animations, 3D rendering and product demos in a responsive landing page.",
    url: `${profile.github}/brewos`,
    linkLabel: "View private GitHub repository",
  },
  {
    title: "Personal Portfolio",
    category: "Frontend",
    status: "This site",
    type: "portfolio",
    description: "A responsive React portfolio with searchable case studies, interactive project previews and a keyboard-accessible command palette.",
    stack: ["React", "Vite", "CSS", "Motion", "Playwright"],
    features: [
      "Project filters and keyboard quick search",
      "Interactive previews and case study dialogs",
      "Light and dark themes with reduced-motion support",
    ],
    lesson: "Making a project portfolio easy to explore with a keyboard, pointer or touch.",
    url: `${profile.github}/portfolio`,
    linkLabel: "View private GitHub repository",
  },
  {
    title: "Python Course Projects",
    category: "Backend",
    status: "Training projects",
    type: "api",
    previewRoutes: [
      ["GET", "/orders", "200 OK"],
      ["POST", "/orders", "201 CREATED"],
      ["PATCH", "/products/{id}", "200 OK"],
    ],
    description: "A collection of Python exercises and backend projects, from a JSON expense tracker to FastAPI services for orders, products and food distribution.",
    stack: ["Python", "FastAPI", "Pydantic", "PostgreSQL"],
    features: [
      "Expense tracking with JSON files",
      "CRUD APIs for product inventory and order management",
      "Database-backed food distribution API with SQLModel and Alembic migrations",
    ],
    lesson: "Building from Python fundamentals to validated REST endpoints and relational persistence.",
    url: `${profile.github}/python-course`,
  },
  {
    title: "Interactive Analytics Dashboard",
    category: "AI & Automation",
    status: "Prototype",
    description: "An analytics workspace for exploring datasets through configurable charts, pivot tables and Gemini-generated insights.",
    stack: ["React", "TypeScript", "Recharts", "Express", "Gemini API"],
    features: [
      "CSV import and editable datasets",
      "Configurable charts, filters and pivot tables",
      "Server-side Gemini integration for insights and chart suggestions",
    ],
    lesson: "Turning uploaded data into interactive visualizations and analysis.",
    url: `${profile.github}/Interactive-dashboard`,
  },
  {
    title: "Universal File Converter",
    category: "AI & Automation",
    status: "Prototype",
    description: "A workspace for converting documents and spreadsheets between formats such as PDF, DOCX, Markdown, CSV and JSON.",
    stack: ["React", "TypeScript", "Express", "Gemini API"],
    features: [
      "Drag-and-drop uploads, conversion queues and preview editing",
      "Local conversions for supported document and spreadsheet formats",
      "Optional Gemini-assisted processing through an Express API",
    ],
    lesson: "Combining local format conversion with optional server-side processing.",
    url: `${profile.github}/-Custom-file-converter`,
  },
  {
    title: "Noor Foods API",
    url: `${profile.github}/python-course/tree/main/week-04/projects/noor-foods-api`,
    category: "Backend",
    status: "In progress",
    type: "api",
    previewRoutes: [
      ["GET", "/products", "200 OK"],
      ["GET", "/categories", "200 OK"],
      ["GET", "/products?page=2", "200 OK"],
    ],
    description:
      "A database-backed REST API for a food distribution business, built around relational data and reliable application logic.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLModel"],
    features: [
      "Product and category queries",
      "Filtering and pagination",
      "Database session management",
      "Relational models and validation",
    ],
    lesson:
      "Building a layered API with database models, service functions and routers.",
  },
  {
    title: "Product List & Cart",
    url: `${profile.github}/food-menu-items`,
    category: "Frontend",
    status: "Practice project",
    type: "shop",
    description:
      "A responsive React storefront with product browsing, category filters and shopping cart interactions.",
    stack: ["React", "JavaScript", "React Router"],
    features: [
      "Product listing and category filters",
      "Shopping cart",
      "Dynamic product routes",
    ],
    lesson: "Managing shared state and reusable UI components.",
  },
];
export const skills = [
  {
    title: "Frontend",
    status: "Practical experience",
    icon: "code",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
    ],
  },
  {
    title: "Backend & data",
    status: "Hands-on training",
    icon: "server",
    items: ["Python", "FastAPI", "Pydantic", "SQLModel", "PostgreSQL", "SQL"],
  },
  {
    title: "Developer tools",
    status: "Working knowledge",
    icon: "tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Bruno",
      "Postman",
      "DBeaver",
      "Vite",
      "Strapi",
    ],
  },
  {
    title: "Next steps",
    status: "Currently learning",
    icon: "spark",
    items: ["Node.js", "Express", "MongoDB", "AI API integration"],
  },
];
export const modules = [
  {
    number: "01",
    title: "Python fundamentals",
    status: "Completed",
    description: "Functions, loops, JSON and file operations.",
  },
  {
    number: "02",
    title: "Python & HTTP",
    status: "Completed",
    description: "Object-oriented programming, enums and HTTP requests.",
  },
  {
    number: "03",
    title: "REST APIs",
    status: "Completed",
    description: "FastAPI, validation, CRUD and API clients.",
  },
  {
    number: "04",
    title: "Database-backed APIs",
    status: "In progress",
    description: "PostgreSQL, Docker, SQLModel and application architecture.",
  },
];
export const certificates = [
  { title: "AI for App Building", date: "2026-08-13", url: "https://coursera.org/verify/KO47QER1UY13" },
  { title: "AI Fundamentals", date: "2026-08-06", url: "https://coursera.org/verify/DSUNJSNDE30B" },
  { title: "Maximize Productivity With AI Tools", date: "2026-07-27", url: "https://coursera.org/verify/E5YIW7M6NNT9" },
];

export const experience = [
  {
    date: "Apr – Jul 2026",
    title: "Software Engineering Intern",
    company: "United Sol · Islamabad",
    description: "Reusable React components, REST API integration, hooks/context and responsive interfaces in an Agile workflow.",
  },
  {
    date: "Jan 2026",
    title: "BS Software Engineering",
    company: "SZABIST · Islamabad",
    description: "Completed undergraduate Software Engineering degree.",
  },
  {
    date: "May – Dec 2025",
    title: "Frontend Development Intern",
    company: "Webloop · Rawalpindi",
    description: "Figma-to-code implementation, reusable component development and Agile collaboration.",
  },
];
