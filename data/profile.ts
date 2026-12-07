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
  greeting: "Hi, I'm",
  name: "Nirmal Patel",
  title: "B.Sc Physics Graduate | Technical & Data Professional",
  tagline:
    "Measuring carefully, analysing honestly and building with code — where physics meets software.",
  resumeUrl: "/resume.pdf",

  /** Hero text (blurred label, typewriter line, pill buttons) */
  heroIntro: {
    label1: "Hey there, meet Nirmal,",
    label2: "Physics graduate & Full Stack Developer from Surat",
    typewriter: "Glad you stopped by. I measure carefully and build with code. So, what are we building?",
    pills: [
      { label: "See my work", href: "#experience" },
      { label: "My physics side", href: "#physics" },
      { label: "Skills & tools", href: "#skills" },
      { label: "Download resume", href: "/resume.pdf", download: true },
    ],
  },

  /**
   * Hero character: a 360° turntable sprite (all frames in one transparent image in /public).
   * The mouse scrubs through the frames. If the file is missing, the built-in 3D character is shown.
   */
  heroCharacter: {
    sprite: "/turntable.webp",
    frames: 59, // number of frames in the sprite (one full 360° turn)
    columns: 10, // frames per row in the sprite
    frameWidth: 198,
    frameHeight: 544,
    alt: "Cartoon 3D character of Nirmal Patel in a coral hoodie, turning to follow your mouse",
    greeting: "Hi! I'm Nirmal 👋",
    clickLines: ["Hi there! 👋", "Physics + code = me ⚛️", "Let's build something!", "Wheee! 🌀"],
  },

  /** Floating card in the hero */
  heroCard: {
    hello: "Hello there, visitor",
    status: "Open to work",
    lines: ["measure()", "analyse()", "build()"],
  },

  /**
   * 3D character in the hero. Change colours / options to look more like you.
   * hairStyle: "short" | "spiky" | "side"
   */
  avatar: {
    skin: "#c98a63",
    hair: "#1c1410",
    hairStyle: "side",
    eyes: "#2a1a10",
    beard: false,
    glasses: false,
    shirt: "#ff7a59",
    shirtAccent: "#ffe4d6",
    pants: "#2b2d6e",
    shoes: "#f8fafc",
  },

  /** Giant moving words behind the hero */
  marquee: ["Physics", "Full Stack", "Data Accuracy", "Measurement", "React & Next.js", "Error Analysis"],

  site: {
    url: "https://portfolio-pi-henna-50.vercel.app", // your live Vercel URL
    description:
      "Portfolio of Nirmal Patel — B.Sc Physics graduate and Full Stack Developer combining measurement, data accuracy and modern web development.",
  },

  /** Section headings: eyebrow + title + italic accent words */
  sections: {
    about: { eyebrow: "01 · About", title: "A physicist who", accent: "writes code" },
    physics: { eyebrow: "02 · Knowledge", title: "Physics &", accent: "measurement" },
    skills: { eyebrow: "03 · Skills", title: "Tools I", accent: "work with" },
    experience: { eyebrow: "04 · Experience", title: "Where I've", accent: "worked" },
    certificates: { eyebrow: "05 · Certificates", title: "Proof of", accent: "learning" },
    education: { eyebrow: "06 · Education", title: "Where I", accent: "studied" },
    contact: { eyebrow: "07 · Contact", title: "Let's build something", accent: "precise." },
  },

  contactIntro:
    "Open to roles that combine physics, data accuracy and software. The quickest way to reach me is email.",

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
      icon: "ruler",
      title: "SI Units & Measurement Standards",
      description: "Base and derived units, conversions and traceable measurement standards.",
    },
    {
      icon: "target",
      title: "Accuracy, Precision & Least Count",
      description: "Reading instruments correctly and knowing the limits of every measurement.",
    },
    {
      icon: "sigma",
      title: "Errors & Error Analysis",
      description: "Systematic and random errors, propagation of uncertainty and significant figures.",
    },
    {
      icon: "thermometer",
      title: "Pressure, Temperature & Heat",
      description: "Thermal properties, heat transfer and pressure measurement in practice.",
    },
    {
      icon: "zap",
      title: "Electricity",
      description: "Voltage, current and resistance — Ohm's law, circuits and measuring instruments.",
    },
    {
      icon: "cpu",
      title: "Electronics Basics & Sensors",
      description: "Basic components and how sensors turn physical quantities into signals.",
    },
    {
      icon: "eye",
      title: "Optics & Light",
      description: "Reflection, refraction, lenses and the behaviour of light.",
    },
    {
      icon: "chart",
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

  /** Short centre links in the navbar */
  navShort: [
    { label: "About", href: "#about" },
    { label: "Physics", href: "#physics" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#experience" },
  ],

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
