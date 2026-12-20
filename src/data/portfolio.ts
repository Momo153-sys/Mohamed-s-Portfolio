export const profile = {
  name: "Mohamed Samba Doumbia",
  role: "Full‑Stack Software Engineer",
  tagline: "Building scalable, real-time applications with strong system design and clean user experiences.",
  location: "Remote · Turkey",
  email: "mohameddoum2000@gmail.com",
  github: "https://github.com/Momo153-sys",
  linkedin: "https://www.linkedin.com/in/mohamed-samba-doumbia-136072238/",
  resume: "/public/Resume.pdf",
};


export const skills = [
  {
    category: "Frontend",
    items: [
      "React",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "TanStack Query",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "GraphQL",
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Classification",
      "Model Evaluation",
      "LLM Integration",
    ],
  },
  {
    category: "Systems & Architecture",
    items: [
      "WebSockets",
      "State Management",
      "Event-Driven Architecture",
      "Authentication / Authorization",
      "Offline-First Applications",
    ],
  },
  {
    category: "Tools & Infrastructure",
    items: [
      "Git",
      "Docker",
      "AWS",
      "Vercel",
      "CI/CD",
      "Supabase",
    ],
  },
] as const;



export const projects = [
  {
    title: "Offmate — Offline AI Assistant",
    summary:
      "An offline-first AI assistant designed to provide private, locally processed AI interactions without relying on continuous internet connectivity.",
    problem:
      "Most AI assistants depend on cloud infrastructure, creating connectivity limitations, privacy concerns, and dependency on external services.",
    solution:
      "Developed an offline AI application using WebLLM and browser-based model inference, with local data persistence and resource management to support a more independent AI experience.",
    stack: [
      "React",
      "TypeScript",
      "WebLLM",
      "Llama 3.2",
      "IndexedDB",
      "Vite",
      "Tailwind CSS",
    ],
    github: "https://github.com/Momo153-sys/Offmate",
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "RouteReady — Offline Transit Planner",
    summary:
      "An offline-first Istanbul public transportation application designed to make route information accessible even without an internet connection.",
    problem:
      "Accessing reliable public transportation information while commuting can be difficult when connectivity is limited.",
    solution:
      "Built a transit application using GTFS transportation data, React, and Dexie for local data persistence, enabling users to access essential route information offline.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Dexie",
      "IndexedDB",
      "GTFS",
      "Tailwind CSS",
    ],
    github: "https://github.com/Momo153-sys/RouteReady",
    demo: "https://routeready-1kd3.onrender.com",
    accent: "from-accent/30 to-primary/20",
  },
  {
    title: "MD SERVICES — International Student Platform",
    summary:
      "A full-stack educational services platform streamlining university discovery, academic opportunities, and pre-registration workflows for international students.",
    problem:
      "Navigating university admissions, program requirements, and pre-registration procedures across Turkish institutions can be fragmented and complex.",
    solution:
      "Built a full-stack platform featuring structured university catalogs, pre-registration workflows, document guides, and administrative management capabilities.",
    stack: [
      "TanStack Start",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
    ],
    github: "https://github.com/Momo153-sys/MD-SERVICE",
    demo: "https://md-service-mu.vercel.app/",
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "Collaborative Whiteboard",
    summary:
      "A real-time collaborative workspace for visual brainstorming and interactive vector-based drawing.",
    problem:
      "Synchronizing drawing operations and maintaining a responsive experience across multiple connected users requires efficient real-time communication.",
    solution:
      "Developed a collaborative drawing application using the HTML5 Canvas API, WebSockets, and Appwrite to synchronize drawing activity between users.",
    stack: [
      "Next.js",
      "TypeScript",
      "Appwrite",
      "Canvas API",
      "TanStack Query",
    ],
    github: "https://github.com/Momo153-sys/Collaborative-Whiteboard",
    demo: "https://collaborative-whiteboard-ruddy-two.vercel.app",
    accent: "from-accent/30 to-primary/20",
  },
  {
    title: "Credit Card Fraud Detection",
    summary:
      "A machine learning classification project focused on identifying fraudulent credit card transactions in a highly imbalanced dataset.",
    problem:
      "Fraudulent transactions represent a very small proportion of transaction data, making accurate detection difficult while maintaining a reasonable false-positive rate.",
    solution:
      "Developed and evaluated classification models using stratified cross-validation and metrics including precision, recall, F1-score, and average precision to assess fraud detection performance.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Machine Learning",
    ],
    github: "https://github.com/Momo153-sys/Credit-Card-Fraud-Detection",
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "MoChat — Real-Time Messaging",
    summary:
      "A real-time messaging application featuring instant communication, user presence, and persistent message history.",
    problem:
      "Maintaining consistent application state and synchronizing messages across multiple connected users requires reliable real-time communication.",
    solution:
      "Implemented an event-driven messaging experience using Appwrite WebSockets and TanStack Query for real-time updates and client-side cache synchronization.",
    stack: [
      "React",
      "TypeScript",
      "Appwrite",
      "TanStack Query",
      "Tailwind CSS",
    ],
    github: "https://github.com/Momo153-sys/Realtime-Chat-App",
    demo: "https://realtime-chat-app-seven-sepia.vercel.app/",
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "Wholesale Customer Classification",
    summary:
      "A supervised machine learning project classifying wholesale customers into HoReCa and Retail business channels using annual spending patterns.",
    problem:
      "Identifying customer business channels from purchasing behavior requires understanding spending patterns across multiple product categories.",
    solution:
      "Implemented and compared K-Nearest Neighbors and Decision Tree classifiers, applying data preprocessing, feature scaling, cross-validation, and classification metrics to evaluate model performance.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "KNN",
      "Decision Trees",
    ],
    github: "https://github.com/Momo153-sys/Wholesale-Customers-Data-Classification",
    accent: "from-accent/30 to-primary/20",
  },
  {
    title: "Breast Cancer Classification",
    summary:
      "A supervised machine learning project predicting whether breast tumors are benign or malignant using diagnostic measurements.",
    problem:
      "Accurately distinguishing malignant tumors from benign ones requires careful model evaluation, particularly when false negatives can have serious consequences.",
    solution:
      "Developed and compared KNN and Decision Tree classifiers using stratified train-test splitting, feature standardization, cross-validation, and precision, recall, and F1-score evaluation.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "KNN",
      "Decision Trees",
    ],
    github: "https://github.com/Momo153-sys/Breast-Cancer-Dataset-Classification",
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "Sentiment Analysis AI",
    summary:
      "A natural language processing application that analyzes text to identify sentiment and emotional tone.",
    problem:
      "Understanding sentiment in unstructured text requires converting natural language into meaningful analytical results.",
    solution:
      "Developed a Python-based sentiment analysis engine and connected it to a lightweight web interface for interactive text analysis.",
    stack: [
      "Python",
      "NLP",
      "NLTK",
      "TextBlob",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    github: "https://github.com/Momo153-sys/Sentiment-Analysis-Model",
    demo: "https://momo153-sys.github.io/Sentiment-Analysis-Model/",
    accent: "from-accent/30 to-primary/20",
  },
  {
    title: "MoShop — E-Commerce Platform",
    summary:
      "A marketplace application featuring user authentication, product management, shopping carts, and order processing.",
    problem:
      "Building an e-commerce application requires coordinating user permissions, product data, shopping cart state, and order workflows.",
    solution:
      "Developed a Node.js and Express backend with MongoDB, implementing authentication, product management, media uploads, and order management.",
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Bcrypt",
      "Multer",
      "EJS",
      "Bootstrap",
    ],
    github: "https://github.com/Momo153-sys/shop-project",
    accent: "from-primary/30 to-accent/20",
  },
] as const;


export const timeline = [
  {
    kind: "work",
    title: "Full-Stack Developer",
    org: "REMAX WISE",
    location: "Lisbon, Portugal (Remote)",
    period: "Feb 2025 — Sep 2025",
    points: [
      "Developed a real estate platform using Next.js and TypeScript, with a focus on usability, performance, and search engine visibility.",
      "Integrated an AI-powered assistant using Groq to support property-related inquiries and improve user interactions.",
      "Implemented Sanity as a headless CMS to manage and deliver dynamic website content.",
    ],
  },
  {
    kind: "work",
    title: "Full-Stack Developer Intern",
    org: "Eman Halıcılık San. Tic. Ltd. Şti.",
    location: "Istanbul, Turkey",
    period: "Apr 2025 — Oct 2025",
    points: [
      "Worked on product and sales data synchronization across marketplaces, including Amazon, Trendyol, and Hepsiburada.",
      "Contributed to website improvements and internal tools supporting the company's e-commerce operations.",
      "Worked with product data and reporting workflows across multiple sales channels.",
    ],
  },
  {
    kind: "work",
    title: "Software Developer Intern",
    org: "Proceedit",
    location: "Barcelona, Spain (Remote)",
    period: "Feb 2024 — Oct 2024",
    points: [
      "Developed cross-platform application components using Flutter and FlutterFlow.",
      "Worked with PostgreSQL and GraphQL, including database integration and troubleshooting data-fetching issues.",
      "Contributed to cloud-based development workflows using AWS and implemented reusable application components.",
    ],
  },
  {
    kind: "edu",
    title: "M.Sc. Information Technology",
    org: "Altınbaş University",
    location: "Istanbul, Turkey",
    period: "2026 — Present",
    points: [
      "Pursuing graduate studies in Information Technology, with an interest in software engineering and applied AI.",
    ],
  },
  {
    kind: "edu",
    title: "B.Sc. Computer Engineering",
    org: "Altınbaş University",
    location: "Istanbul, Turkey",
    period: "2022 — 2026",
    points: [
      "Completed undergraduate studies in Computer Engineering, developing a foundation in software development, algorithms, databases, and machine learning.",
    ],
  },
] as const;
