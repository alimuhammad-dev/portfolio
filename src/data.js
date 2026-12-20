export const profile = {
  github: "https://github.com/alimuhammad-dev",
  linkedin: "https://www.linkedin.com/in/alimuhammadsaeed/",
  email: "alimuhammadsaeedd@gmail.com",
};

export const navigationSections = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const projectCategories = ["Web Development", "Backend", "Full-Stack", "AI & Automation"];

export const projects = [
  {
    title: "Noor Foods",
    url: `${profile.github}/python-course/tree/main/week-04/projects/noor-foods-api`,
    category: "Backend",
    status: "In progress",
    type: "api",
    previewRoutes: [
      [
        "GET",
        "/products",
        "200 OK"
      ],
      [
        "GET",
        "/categories",
        "200 OK"
      ],
      [
        "GET",
        "/products?page=2",
        "200 OK"
      ]
    ],
    description: "An order and inventory API for a food distributor with a dataset of 200,000 sample orders.",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLModel",
      "Docker"
    ],
    features: [
      "Filtering and pagination across 200,000 sample orders",
      "Authentication and checkout workflows",
      "Combined quantities for duplicate cart entries"
    ],
    lesson: "Two lines can each fit available stock while their combined quantity exceeds it. Checkout must validate the total for each product.",
    featured: true,
    problem: "A distributor needs to find orders quickly and keep checkout within available stock.",
    solution: "Pair a searchable order ledger with stock validation at checkout.",
    implementation: "I built authenticated order and checkout workflows with FastAPI and SQLModel over PostgreSQL."
  },
  {
    title: "AI-Powered Analytics Dashboard",
    category: "AI & Automation",
    status: "Prototype",
    description: "A prototype for exploring CSV and JSON data with natural-language questions, charts and Gemini-generated insights.",
    stack: [
      "React",
      "TypeScript",
      "Recharts",
      "Express",
      "Gemini API"
    ],
    features: [
      "CSV and JSON imports",
      "Natural-language queries and chart recommendations",
      "Interactive visualizations and data quality analysis"
    ],
    lesson: "An informative chart depends on the quality of the imported data and the fields chosen for comparison.",
    url: `${profile.github}/Interactive-dashboard`,
    type: "analytics",
    featured: true,
    problem: "A spreadsheet can hold the answer to a business question without making the relevant comparison easy to see.",
    solution: "Let users import data, ask a question and explore the answer visually.",
    implementation: "I connected a React and TypeScript workspace to Gemini through Express for analytical insights and chart recommendations."
  },
  {
    title: "InventoryOS",
    category: "Full-Stack",
    status: "In progress",
    type: "inventory",
    description: "A multi-tenant inventory workspace for vendors to adjust stock and transfer goods between warehouses.",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL"
    ],
    features: [
      "Vendor data isolation",
      "Role-based permissions",
      "Stock adjustments, warehouse transfers and inventory validation"
    ],
    lesson: "Each inventory operation must respect both the vendor boundary and the permissions of the person making the change.",
    url: `${profile.github}/Inventory-Management-System`,
    featured: true,
    problem: "Vendors sharing a platform need separate catalogs, stock records and access permissions.",
    solution: "Give each vendor an isolated inventory workspace with role-based access.",
    implementation: "I built stock adjustments and warehouse transfers with FastAPI, PostgreSQL and a React client, with integration tests for inventory and tenant boundaries."
  },
  {
    title: "Cafe Management System",
    category: "Full-Stack",
    status: "Repository",
    type: "cafe",
    description: "RestaurantOS connects table-side QR ordering to kitchen tickets, waiter requests and checkout across multiple restaurants.",
    stack: [
      "Next.js",
      "TypeScript",
      "SQLite",
      "Prisma"
    ],
    features: [
      "Independent guest sessions per table",
      "Kitchen display with item-level status",
      "Separate staff and restaurant-owner workflows"
    ],
    lesson: "Coordinating guest orders and kitchen updates across restaurant roles.",
    url: `${profile.github}/Cafe-Management-System`
  },
  {
    title: "PACEFORM Sports Drink",
    category: "Web Development",
    status: "Brand concept",
    screenshot: {
      url: new URL("../assets/paceform-preview.jpg", import.meta.url).href,
      alt: "PACEFORM’s lime-green sports drink bottle on a floodlit running track"
    },
    description: "A sports drink launch site with a 3D product story that takes visitors from the bottle to the pour across seven scroll-driven chapters.",
    stack: [
      "React",
      "TypeScript",
      "React Three Fiber",
      "GSAP",
      "Vite"
    ],
    features: [
      "Original 3D bottle and packaging with three selectable flavors",
      "Scroll-controlled bottle exploration and a reversible pour",
      "Keyboard navigation, reduced-motion support and static fallbacks for WebGL"
    ],
    lesson: "Keeping an interactive product story accessible across input methods and rendering capabilities.",
    url: `${profile.github}/sports-drink`
  },
  {
    title: "BrewOS",
    category: "Web Development",
    status: "In progress",
    screenshot: {
      url: new URL("../assets/brewos-preview.jpg", import.meta.url).href,
      alt: "BrewOS’s exploded espresso machine with the portafilter and steam wand labeled"
    },
    description: "A coffee-platform landing page with an interactive 3D espresso machine and a simulated ordering flow.",
    stack: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "GSAP"
    ],
    features: [
      "Scroll-driven espresso-machine sequence with an exploded view",
      "Animated espresso pour and interactive ordering demo",
      "Sample order activity and intelligence dashboard preview"
    ],
    lesson: "Combining scroll animations, 3D rendering and product demos in a responsive landing page.",
    url: `${profile.github}/brewos`
  },
  {
    title: "Personal Portfolio",
    category: "Web Development",
    status: "This site",
    type: "portfolio",
    description: "A responsive React portfolio with searchable case studies, interactive project previews and a keyboard-accessible command palette.",
    stack: [
      "React",
      "Vite",
      "CSS",
      "Motion",
      "Playwright"
    ],
    features: [
      "Project filters and keyboard quick search",
      "Interactive previews and case study dialogs",
      "Light and dark themes with reduced-motion support"
    ],
    lesson: "Making a project portfolio easy to explore with a keyboard, pointer or touch.",
    url: `${profile.github}/portfolio`,
    linkLabel: "View private GitHub repository"
  },
  {
    title: "Python Course Projects",
    category: "Backend",
    status: "Training projects",
    type: "api",
    previewRoutes: [
      [
        "GET",
        "/orders",
        "200 OK"
      ],
      [
        "POST",
        "/orders",
        "201 CREATED"
      ],
      [
        "PATCH",
        "/products/{id}",
        "200 OK"
      ]
    ],
    description: "A collection of Python exercises and backend projects, from a JSON expense tracker to FastAPI services for orders, products and food distribution.",
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "PostgreSQL"
    ],
    features: [
      "Expense tracking with JSON files",
      "CRUD APIs for product inventory and order management",
      "Database-backed food distribution API with SQLModel and Alembic migrations"
    ],
    lesson: "Building from Python fundamentals to validated REST endpoints and relational persistence.",
    url: `${profile.github}/python-course`
  },
  {
    title: "Universal File Converter",
    category: "AI & Automation",
    status: "Prototype",
    description: "A workspace for converting documents and spreadsheets between formats such as PDF, DOCX, Markdown, CSV and JSON.",
    stack: [
      "React",
      "TypeScript",
      "Express",
      "Gemini API"
    ],
    features: [
      "Drag-and-drop uploads, conversion queues and preview editing",
      "Local conversions for supported document and spreadsheet formats",
      "Optional Gemini-assisted processing through an Express API"
    ],
    lesson: "Combining local format conversion with optional server-side processing.",
    url: `${profile.github}/-Custom-file-converter`
  },
  {
    title: "Product List & Cart",
    url: `${profile.github}/food-menu-items`,
    category: "Web Development",
    status: "Practice project",
    type: "shop",
    description: "A responsive React storefront with product browsing, category filters and shopping cart interactions.",
    stack: [
      "React",
      "JavaScript",
      "React Router"
    ],
    features: [
      "Product listing and category filters",
      "Shopping cart",
      "Dynamic product routes"
    ],
    lesson: "Managing shared state and reusable UI components."
  }
];

export const skills = [
  {
    title: "Programming Languages",
    status: "Working knowledge",
    icon: "code",
    items: [
      "Python",
      "JavaScript ES6+",
      "SQL",
      "C++"
    ]
  },
  {
    title: "Backend and Databases",
    status: "Practical experience",
    icon: "server",
    items: [
      "FastAPI",
      "PostgreSQL",
      "SQLModel",
      "Pydantic",
      "Database Design"
    ]
  },
  {
    title: "Applied AI",
    status: "Practical experience",
    icon: "spark",
    items: [
      "Gemini API",
      "Generative AI",
      "Prompt Engineering",
      "Model Context Protocol (MCP)",
      "AI-Assisted Development"
    ]
  },
  {
    title: "AI Engineering — In Progress",
    status: "Currently learning",
    icon: "network",
    items: [
      "LLMs",
      "RAG",
      "Agentic AI",
      "Embeddings",
      "Vector Databases",
      "Semantic Search",
      "Tool Calling"
    ]
  },
  {
    title: "Web Development",
    status: "Practical experience",
    icon: "web",
    items: [
      "React.js",
      "Next.js (Basic)",
      "React Hooks",
      "Context API",
      "HTML5",
      "CSS3",
      "Tailwind CSS"
    ]
  },
  {
    title: "Tools and Deployment",
    status: "Working knowledge",
    icon: "tools",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Vercel",
      "Playwright",
      "Bruno",
      "Postman",
      "Claude Code",
      "Codex"
    ]
  }
];

export const modules = [
  {
    number: "01",
    title: "Python and Software Engineering",
    status: "Hands-on",
    description: "Built Python scripts and API services. Studied error handling, validation and program structure."
  },
  {
    number: "02",
    title: "Backend Development and Databases",
    status: "Hands-on",
    description: "Built FastAPI endpoints with PostgreSQL and SQLModel. Used Docker for database management and SQL joins and aggregations to query related records."
  },
  {
    number: "03",
    title: "Full-Stack Application Development",
    status: "Hands-on",
    description: "Connected React interfaces to backend workflows for order and inventory management."
  },
  {
    number: "04",
    title: "AI-Assisted Software Engineering",
    status: "Hands-on",
    description: "Practiced prompt engineering, AI-assisted development and Model Context Protocol (MCP)."
  },
  {
    number: "05",
    title: "LLMs and AI Agents",
    status: "Currently learning",
    description: "Integrated the Gemini API and tracked token usage. Now studying large language models, agentic AI, tool calling, conversation memory, evaluation and guardrails."
  },
  {
    number: "06",
    title: "Retrieval-Augmented Generation",
    status: "Currently learning",
    description: "Studying document chunking, embeddings, vector databases and semantic search for retrieving evidence before generating an answer."
  },
  {
    number: "07",
    title: "Business Analysis and Workflow Automation",
    status: "Mixed",
    description: "Analyzed business requirements in a procurement automation case study involving 150+ suppliers. Practical workflow automation with n8n is upcoming."
  },
  {
    number: "08",
    title: "Production Deployment and Capstone",
    status: "Upcoming",
    description: "Cloud deployment, monitoring and capstone delivery are planned practical work."
  }
];

export const certificates = [
  { title: "AI for App Building", date: "2026-08-13", url: "https://coursera.org/verify/KO47QER1UY13" },
  { title: "AI Fundamentals", date: "2026-08-06", url: "https://coursera.org/verify/DSUNJSNDE30B" },
  { title: "Maximize Productivity With AI Tools", date: "2026-07-27", url: "https://coursera.org/verify/E5YIW7M6NNT9" },
];

export const experience = [
  {
    date: "April 2026 – July 2026",
    title: "Software Engineering Intern",
    company: "United Sol Pvt. Ltd. · Islamabad",
    description: "I contributed to 3+ projects on a 12-developer team and delivered 11 production web pages for one website. I coordinated deadlines with the project manager, built React.js features and resolved technical issues independently and with senior engineers."
  },
  {
    date: "February 2022 – February 2026",
    title: "Bachelor of Science in Software Engineering",
    company: "SZABIST University · Islamabad",
    description: "CGPA 3.29/4.00."
  },
  {
    date: "May 2025 – December 2025",
    title: "Web Developer Intern",
    company: "Webloop · Rawalpindi",
    description: "I translated Figma designs into responsive web applications, built reusable React.js and JavaScript components, and submitted changes through GitHub for review and integration."
  }
];
