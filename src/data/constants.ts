// Order is the keycap layout, 6 per row. Tools come from the resume.
export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  HTML = "html",
  CSS = "css",
  TAILWIND = "tailwind",
  BOOTSTRAP = "bootstrap",
  NODEJS = "nodejs",
  EXPRESS = "express",
  PYTHON = "python",
  FASTAPI = "fastapi",
  PYDANTIC = "pydantic",
  JAVA = "java",
  CPP = "cpp",
  C = "c",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  MYSQL = "mysql",
  SQLITE = "sqlite",
  GIT = "git",
  GITHUB = "github",
  POSTMAN = "postman",
  VSCODE = "vscode",
  SERVICENOW = "servicenow",
}
export type Skill = {
  name: string;
  label: string;
  shortDescription: string;
  /** Accent used by the HTML grid. */
  color: string;
  /** Full-colour icon for the HTML grid and badges. */
  icon: string;
  /** White artwork printed on the 3D key. */
  keyboardIcon: string;
  /** Plastic colour of the 3D keycap. */
  keyboardColor: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    name: "js",
    label: "JavaScript",
    shortDescription: "My first language for the web, on both sides of it",
    color: "#f0db4f",
    icon: "/assets/keyboard/icons/js.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    name: "ts",
    label: "TypeScript",
    shortDescription: "JavaScript with the mistakes caught early",
    color: "#3178c6",
    icon: "/assets/keyboard/icons/ts.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.REACT]: {
    name: "react",
    label: "React",
    shortDescription: "Interfaces for my job portal and expense tracker",
    color: "#61dafb",
    icon: "/assets/keyboard/icons/react.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.HTML]: {
    name: "html",
    label: "HTML5",
    shortDescription: "Semantic structure before any styling",
    color: "#e34f26",
    icon: "/assets/keyboard/icons/html.svg",
    keyboardIcon: "/assets/keyboard/logos/html.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.CSS]: {
    name: "css",
    label: "CSS3",
    shortDescription: "Responsive layouts, small phones included",
    color: "#2b7fd4",
    icon: "/assets/keyboard/icons/css.svg",
    keyboardIcon: "/assets/keyboard/logos/css.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.TAILWIND]: {
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Styling that stays next to the markup",
    color: "#38bdf8",
    icon: "/assets/keyboard/icons/tailwind.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.BOOTSTRAP]: {
    name: "bootstrap",
    label: "Bootstrap",
    shortDescription: "Quick, dependable UI foundations",
    color: "#8a4dff",
    icon: "/assets/keyboard/icons/bootstrap.svg",
    keyboardIcon: "/assets/keyboard/logos/bootstrap.svg",
    keyboardColor: "#7a3cf0",
  },
  [SkillNames.NODEJS]: {
    name: "nodejs",
    label: "Node.js",
    shortDescription: "The server behind my MERN projects",
    color: "#6cc24a",
    icon: "/assets/keyboard/icons/nodejs.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#00952c",
  },
  [SkillNames.EXPRESS]: {
    name: "express",
    label: "Express",
    shortDescription: "REST APIs with MVC and validation",
    color: "#9ca3af",
    icon: "/assets/keyboard/icons/express.svg",
    keyboardIcon: "/assets/keyboard/logos/express.svg",
    keyboardColor: "#343638",
  },
  [SkillNames.PYTHON]: {
    name: "python",
    label: "Python",
    shortDescription: "Runs the scoring in my resume screener",
    color: "#ffd43b",
    icon: "/assets/keyboard/icons/python.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#2f6fa8",
  },
  [SkillNames.FASTAPI]: {
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "Typed endpoints for the resume screener",
    color: "#009688",
    icon: "/assets/keyboard/icons/fastapi.svg",
    keyboardIcon: "/assets/keyboard/logos/fastapi.svg",
    keyboardColor: "#009688",
  },
  [SkillNames.PYDANTIC]: {
    name: "pydantic",
    label: "Pydantic",
    shortDescription: "Checks every response the model returns",
    color: "#e92063",
    icon: "/assets/keyboard/icons/pydantic.svg",
    keyboardIcon: "/assets/keyboard/logos/pydantic.svg",
    keyboardColor: "#e92063",
  },
  [SkillNames.JAVA]: {
    name: "java",
    label: "Java",
    shortDescription: "Object-oriented programming, properly",
    color: "#f89820",
    icon: "/assets/keyboard/icons/java.svg",
    keyboardIcon: "/assets/keyboard/logos/java.svg",
    keyboardColor: "#e57000",
  },
  [SkillNames.CPP]: {
    name: "cpp",
    label: "C++",
    shortDescription: "My pick for data structures and algorithms",
    color: "#659ad2",
    icon: "/assets/keyboard/icons/cpp.svg",
    keyboardIcon: "/assets/keyboard/logos/cpp.svg",
    keyboardColor: "#005f9e",
  },
  [SkillNames.C]: {
    name: "c",
    label: "C",
    shortDescription: "Where I learned what memory is",
    color: "#a8b9cc",
    icon: "/assets/keyboard/icons/c.svg",
    keyboardIcon: "/assets/keyboard/logos/c.svg",
    keyboardColor: "#4a5fb0",
  },
  [SkillNames.POSTGRES]: {
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Transactions and totals in the expense tracker",
    color: "#4f8fc0",
    icon: "/assets/keyboard/icons/postgres.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.MONGODB]: {
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Indexed collections for fast job search",
    color: "#4db33d",
    icon: "/assets/keyboard/icons/mongodb.svg",
    keyboardIcon: "/assets/keyboard/logos/mongodb.svg",
    keyboardColor: "#00a83a",
  },
  [SkillNames.MYSQL]: {
    name: "mysql",
    label: "MySQL",
    shortDescription: "Relational modelling and SQL",
    color: "#00758f",
    icon: "/assets/keyboard/icons/mysql.svg",
    keyboardIcon: "/assets/keyboard/logos/mysql.svg",
    keyboardColor: "#008fb0",
  },
  [SkillNames.SQLITE]: {
    name: "sqlite",
    label: "SQLite",
    shortDescription: "A whole database in a single file",
    color: "#5fb4e5",
    icon: "/assets/keyboard/icons/sqlite.svg",
    keyboardIcon: "/assets/keyboard/logos/sqlite.svg",
    keyboardColor: "#1b5a82",
  },
  [SkillNames.GIT]: {
    name: "git",
    label: "Git",
    shortDescription: "Small commits, readable history",
    color: "#f1502f",
    icon: "/assets/keyboard/icons/git.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    name: "github",
    label: "GitHub",
    shortDescription: "Where my code lives",
    color: "#e6edf3",
    icon: "/assets/keyboard/icons/github.svg",
    keyboardIcon: "/assets/keyboard/logos/github.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.POSTMAN]: {
    name: "postman",
    label: "Postman",
    shortDescription: "Testing and debugging REST integrations",
    color: "#ff6c37",
    icon: "/assets/keyboard/icons/postman.svg",
    keyboardIcon: "/assets/keyboard/logos/postman.svg",
    keyboardColor: "#ff6c37",
  },
  [SkillNames.VSCODE]: {
    name: "vscode",
    label: "VS Code",
    shortDescription: "Where most of my day happens",
    color: "#0098ff",
    icon: "/assets/keyboard/icons/vscode.svg",
    keyboardIcon: "/assets/keyboard/logos/vscode.svg",
    keyboardColor: "#0078d4",
  },
  [SkillNames.SERVICENOW]: {
    name: "servicenow",
    label: "ServiceNow",
    shortDescription: "ITSM modules, Flow Designer and Glide API",
    color: "#62d84e",
    icon: "/assets/keyboard/icons/servicenow.svg",
    keyboardIcon: "/assets/keyboard/logos/servicenow.svg",
    keyboardColor: "#1f8476",
  },
};

export type Experience = {
  id: string;
  period: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const ABOUT =
  "I studied computer science with AI and machine learning, then spent six months building on ServiceNow for people who depended on it every day. I like the whole stack: designing the schema, writing the API and finishing the interface.";

export const EXPERIENCE: Experience[] = [
  {
    id: "bangmetric",
    period: "Nov 2025 - Apr 2026",
    title: "ServiceNow Developer Intern",
    company: "Bangmetric LLC · Noida",
    description: [
      "Built and customized Incident, Problem and Change Management modules in an Agile team.",
      "Replaced manual workflows with Business Rules, Client Scripts, Script Includes, Glide API and Flow Designer.",
      "Designed secure REST integrations between ServiceNow and external applications, tested with Postman.",
      "Developed Service Catalog items, dynamic forms and approval workflows from reusable components.",
    ],
    skills: [SkillNames.SERVICENOW, SkillNames.JS, SkillNames.POSTMAN],
  },
];

export const EDUCATION: Experience[] = [
  {
    id: "niet",
    period: "2022 - 2026",
    title: "B.Tech, Computer Science (AI & ML)",
    company: "Noida Institute of Engineering and Technology · Greater Noida",
    description: [
      "CGPA 7.78 / 10.",
      "Data structures and algorithms, system design, DBMS, operating systems, computer networks and machine learning.",
    ],
    skills: [],
  },
  {
    id: "dps",
    period: "2020 - 2022",
    title: "Class XII and Class X, CBSE",
    company: "Delhi Public School · Varanasi",
    description: ["Class XII 80.2%, Class X 80.6%."],
    skills: [],
  },
];

export const CERTIFICATIONS = [
  { name: "Python for Data Science, AI & Development", issuer: "IBM" },
  { name: "Introduction to Artificial Intelligence (AI)", issuer: "IBM" },
  { name: "Deep Learning for Developers", issuer: "Infosys Springboard" },
  { name: "Human-Centered Design for Inclusive Innovation", issuer: "University of Toronto" },
  {
    name: "Basic Data Descriptors, Statistical Distributions, and Application to Business Decisions",
    issuer: "Rice University",
  },
];
