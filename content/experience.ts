/**
 * Copy and data for the Experience section.
 *
 * A portfolio for someone two months out of a degree is incomplete without this:
 * a recruiter screening for a first-role hire is looking for three specific
 * things — a real job, a real qualification, and evidence of learning outside
 * both — and none of them are derivable from a project grid.
 *
 * Everything here is taken verbatim from the résumé in public/resume.pdf, so the
 * page and the PDF cannot tell a visitor two different stories. If a date or a
 * course title changes in one, change it in the other.
 */

export interface Role {
  /** Short enough for a mono label — this sits in a narrow left column. */
  period: string
  title: string
  org: string
  place: string
  /** What was actually done. Three or four, each one a thing, not an adjective. */
  points: string[]
  /** Slug of the case study covering this work, if there is one. */
  caseStudy?: string
}

export interface Study {
  period: string
  qualification: string
  org: string
  place: string
  /** Coursework or result — the line under the institution. */
  detail?: string
}

export interface Certificate {
  name: string
  issuer: string
}

export const experience = {
  label: 'Experience',
  headline: 'Where the work',
  headlineAccent: 'has actually happened.',
  lead: 'One internship, one degree finishing this year, and the courses I took because I wanted the subject rather than the credit. Short list — I would rather it be checkable than long.',

  roles: [
    {
      period: 'Nov 2025 – Apr 2026',
      title: 'ServiceNow Developer Intern',
      org: 'Bangmetric LLC',
      place: 'Noida, UP',
      points: [
        'Configured and customised ServiceNow for core ITSM processes — incident, problem and change management — on an instance real teams used every day.',
        'Moved manual steps into automation with Client Scripts, Business Rules, Script Includes and Flow Designer, so a request stopped waiting for someone to notice it.',
        'Built REST API integrations for secure data exchange with external applications, letting workflows span systems instead of stopping at the platform boundary.',
        'Built and customised Service Catalog items, forms and workflows — including removing fields that turned out not to be used by anyone.',
      ],
      caseStudy: 'itsm-automation',
    },
  ] satisfies Role[],

  education: [
    {
      period: '2022 – 2026',
      qualification: 'B.Tech, Computer Science (AI & ML)',
      org: 'Noida Institute of Engineering and Technology',
      place: 'Greater Noida, UP',
      detail:
        'Data Structures · Software Development · Machine Learning · Database Management · Artificial Intelligence · Operating Systems · Systems Design · Computer Networks',
    },
    {
      period: '2020 – 2022',
      qualification: '10+2, CBSE',
      org: 'Delhi Public School',
      place: 'Varanasi, UP',
    },
  ] satisfies Study[],

  /** Ordered so the two that are actually relevant to the work sit first. */
  certifications: [
    { name: 'Introduction to Artificial Intelligence (AI)', issuer: 'IBM' },
    { name: 'Python for Data Science, AI Development', issuer: 'IBM' },
    { name: 'Deep Learning for Developers', issuer: 'Infosys Springboard' },
    {
      name: 'Basic Data Descriptors, Statistical Distributions and Application to Business Decisions',
      issuer: 'Rice University',
    },
    {
      name: 'Human-Centered Design for Inclusive Innovation',
      issuer: 'University of Toronto',
    },
  ] satisfies Certificate[],

  /** The graduation line, stated once, where a recruiter is looking for it. */
  availabilityNote: 'B.Tech completes May 2026 — available to start full-time now.',
}
