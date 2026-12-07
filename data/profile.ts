/**
 * ALL site content lives in this file.
 * Edit text, skills, experience, education and certificates here —
 * no need to touch any component.
 */

export type Skill = {
  name: string;
  /** Key used to pick the logo (see components/Skills.tsx). */
  icon: string;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export type TimelineItem = {
  title: string;
  place: string;
  period: string;
  points?: string[];
};

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  /** Path inside /public, e.g. "/certificates/my-cert.jpg" */
  image: string;
};

export const profile = {
  name: "Nirmal Patel",
  title: "B.Sc Physics Graduate | Technical & Data Professional",
  tagline:
    "Measuring carefully, analysing honestly and building with code — where physics meets software.",
  resumeUrl: "/resume.pdf",

  site: {
    url: "https://nirmal-patel.vercel.app", // update after your first Vercel deploy
    description:
      "Portfolio of Nirmal Patel — B.Sc Physics graduate and Full Stack Developer combining measurement, data accuracy and modern web development.",
  },

  about: [
    "I am a Physics graduate with a strong base in measurement, error analysis, electricity, heat and optics, plus 3+ years of experience as a Full Stack Developer.",
    "I am careful with data, accuracy and clear records — the same habits a good lab demands are the ones I bring to every project.",
    "I am looking for a role that uses my physics knowledge together with my computer skills.",
  ],

  highlights: [
    { value: "3+", label: "Years as Full Stack Developer" },
    { value: "B.Sc", label: "Physics, VNSGU" },
    { value: "SQL + NoSQL", label: "Data handling & cleaning" },
  ],

  physics: [
    {
      title: "SI Units & Measurement Standards",
      description: "Base and derived units, conversions and traceable measurement standards.",
    },
    {
      title: "Accuracy, Precision & Least Count",
      description: "Reading instruments correctly and knowing the limits of every measurement.",
    },
    {
      title: "Errors & Error Analysis",
      description: "Systematic and random errors, propagation of uncertainty and significant figures.",
    },
    {
      title: "Pressure, Temperature & Heat",
      description: "Thermal properties, heat transfer and pressure measurement in practice.",
    },
    {
      title: "Electricity",
      description: "Voltage, current and resistance — Ohm's law, circuits and measuring instruments.",
    },
    {
      title: "Electronics Basics & Sensors",
      description: "Basic components and how sensors turn physical quantities into signals.",
    },
    {
      title: "Optics & Light",
      description: "Reflection, refraction, lenses and the behaviour of light.",
    },
    {
      title: "Readings, Graphs & Lab Reports",
      description: "Recording observations cleanly, plotting graphs and writing clear reports.",
    },
  ],

  skillGroups: [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "Angular", icon: "angular" },
        { name: "HTML", icon: "html" },
        { name: "CSS", icon: "css" },
        { name: "JavaScript", icon: "javascript" },
      ],
    },
    {
      title: "Backend & Data",
      skills: [
        { name: "Node.js", icon: "nodejs" },
        { name: "SQL", icon: "sql" },
        { name: "NoSQL (MongoDB)", icon: "mongodb" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "C++ (basic)", icon: "cplusplus" },
        { name: "AI tools", icon: "ai" },
      ],
    },
    {
      title: "Working style",
      skills: [
        { name: "Attention to detail", icon: "detail" },
        { name: "Accuracy", icon: "accuracy" },
        { name: "Problem solving with AI tools", icon: "problem" },
        { name: "Record keeping", icon: "records" },
        { name: "Teamwork", icon: "team" },
      ],
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      title: "Full Stack Developer",
      place: "Vivid Web Solution",
      period: "2023 – Present",
      points: [
        "Build and maintain websites and web apps with React, Next.js, Angular and Node.js",
        "Create automation with AI tools to reduce manual, repetitive work",
        "Work with SQL and NoSQL databases; check and clean data for accuracy",
        "Test features before release, find root causes of errors, keep clear documentation",
      ],
    },
  ] satisfies TimelineItem[],

  /**
   * To add a certificate:
   * 1. Put the image in /public/certificates (e.g. my-cert.jpg)
   * 2. Add one entry below.
   */
  certificates: [
    {
      title: "Certificate Title One",
      issuer: "Issuing Organisation",
      year: "2024",
      image: "/certificates/placeholder-1.svg",
    },
    {
      title: "Certificate Title Two",
      issuer: "Issuing Organisation",
      year: "2023",
      image: "/certificates/placeholder-2.svg",
    },
  ] satisfies Certificate[],

  education: [
    {
      title: "B.Sc Physics",
      place: "Veer Narmad South Gujarat University (VNSGU), Surat",
      period: "2017 – 2020",
    },
    {
      title: "Higher Secondary (12th) Science",
      place: "GSHSEB, Gandhinagar",
      period: "2017",
    },
    {
      title: "Full Stack / Front-End Development Program",
      place: "Relevel by Unacademy",
      period: "2022",
    },
  ] satisfies TimelineItem[],

  contact: {
    email: "nirs2435@gmail.com",
    github: "https://github.com/NeeMu1017",
    githubLabel: "github.com/NeeMu1017",
    location: "Surat, Gujarat",
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Physics", href: "#physics" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Certificates", href: "#certificates" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
};
