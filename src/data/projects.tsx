import { ReactNode } from "react";
import SlideShow from "@/components/slide-show";
import { TypographyH3 } from "@/components/ui/typography";
import { SKILLS, SkillNames } from "./constants";

type DockSkill = { title: string; icon: ReactNode };

export type Project = {
  id: string;
  category: string;
  title: string;
  /** Card screenshot. Without one the card shows the stack instead. */
  src?: string;
  /** Front to back, drawn on the card when there is no screenshot. */
  stack: SkillNames[];
  wallpaper: string;
  skills: { frontend: DockSkill[]; backend: DockSkill[] };
  live?: string;
  github?: string;
  content: ReactNode;
};

const dock = (...names: SkillNames[]): DockSkill[] =>
  names.map((name) => ({
    title: SKILLS[name].label,
    // eslint-disable-next-line @next/next/no-img-element
    icon: <img src={SKILLS[name].icon} alt={SKILLS[name].label} className="size-full object-contain" />,
  }));

const Lead = ({ children }: { children: ReactNode }) => (
  <p className="text-xl leading-snug md:text-2xl">{children}</p>
);
const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <TypographyH3 className="mb-3 mt-10">{title}</TypographyH3>
    <div className="space-y-4 leading-relaxed text-muted-foreground">{children}</div>
  </>
);

const projects: Project[] = [
  {
    id: "ai-resume-screener",
    category: "AI · FastAPI",
    title: "AI Resume Screener",
    src: "/assets/projects/ai-resume-screener/shortlist.png",
    stack: [SkillNames.JS, SkillNames.FASTAPI, SkillNames.PYTHON],
    wallpaper: "linear-gradient(135deg, #0f766e, #1d4ed8 55%, #7c3aed)",
    skills: {
      frontend: dock(SkillNames.JS, SkillNames.HTML, SkillNames.CSS),
      backend: dock(SkillNames.PYTHON, SkillNames.FASTAPI, SkillNames.PYDANTIC),
    },
    live: "https://resume-screener-iota-virid.vercel.app",
    github: "https://github.com/SHUBH-snippet/Resume-Screener",
    content: (
      <div>
        <Lead>
          Upload PDF or DOCX resumes, paste a job description, and get a ranked shortlist with a
          score out of 100 and the reasons behind it.
        </Lead>
        <Part title="The model reads, Python scores">
          <p>
            The job description becomes a list of numbered requirements. The language model only
            answers yes, partial or no to each one, with a few words of evidence. Plain Python then
            calculates the weighted score, so every point can be traced.
          </p>
          <SlideShow images={["/assets/projects/ai-resume-screener/shortlist.png"]} />
          <SlideShow images={["/assets/projects/ai-resume-screener/score-details.png"]} />
          <p className="text-sm">The candidates in these screenshots are made up.</p>
        </Part>
        <Part title="Model output is untrusted input">
          <p>
            Pydantic validates every response. A malformed one is requested once more, and after
            that the user sees a clear error instead of a half-filled result.
          </p>
        </Part>
        <Part title="Working inside a small quota">
          <p>
            When the Groq limit is reached, the page shows a countdown and picks up where it
            stopped. Parsed resumes are cached. The live site is protected by an access code, and
            results export to CSV.
          </p>
        </Part>
      </div>
    ),
  },
  {
    id: "ai-job-portal",
    category: "MERN stack",
    title: "AI Job Portal",
    stack: [SkillNames.REACT, SkillNames.EXPRESS, SkillNames.MONGODB],
    wallpaper: "linear-gradient(135deg, #be123c, #c2410c 50%, #f59e0b)",
    skills: {
      frontend: dock(SkillNames.REACT, SkillNames.TAILWIND, SkillNames.BOOTSTRAP),
      backend: dock(SkillNames.NODEJS, SkillNames.EXPRESS, SkillNames.MONGODB),
    },
    content: (
      <div>
        <Lead>
          A job portal for two audiences: seekers who want a short, relevant list, and recruiters
          who want to see everyone who applied.
        </Lead>
        <Part title="Matching you can explain">
          <p>
            Each profile is scored against a posting on skills, experience and location, and the
            matching skills are shown beside the score. It is a weighted pass over structured data,
            not a trained model.
          </p>
        </Part>
        <Part title="API and data">
          <p>
            REST APIs in Node.js and Express, structured as MVC with input validation and error
            handling. Indexed MongoDB collections keep search and the recruiter dashboard fast.
          </p>
        </Part>
        <p className="mt-10 text-sm text-muted-foreground">
          A personal project that was never deployed, so there is no live link.
        </p>
      </div>
    ),
  },
  {
    id: "expense-tracker",
    category: "Analytics dashboard",
    title: "Expense Tracker",
    stack: [SkillNames.REACT, SkillNames.NODEJS, SkillNames.POSTGRES],
    wallpaper: "linear-gradient(135deg, #065f46, #0e7490 50%, #1e3a8a)",
    skills: {
      frontend: dock(SkillNames.REACT),
      backend: dock(SkillNames.NODEJS, SkillNames.EXPRESS, SkillNames.POSTGRES, SkillNames.MONGODB),
    },
    content: (
      <div>
        <Lead>
          Transactions with category tags, a dashboard of bar, line and pie charts, and reports
          exported to PDF or CSV.
        </Lead>
        <Part title="Totals belong in the database">
          <p>
            The first version fetched every transaction and added them up in the browser. Moving
            the sums into SQL means the page receives one row per category instead of a year of
            transactions.
          </p>
        </Part>
        <Part title="Exports that agree with the charts">
          <p>
            PDF and CSV reports are generated on the server from the same queries the charts use,
            so the two cannot disagree.
          </p>
        </Part>
        <p className="mt-10 text-sm text-muted-foreground">
          A personal project in a private repository, with no live deployment.
        </p>
      </div>
    ),
  },
];
export default projects;
