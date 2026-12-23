export type Lang = "es" | "en";

export type ProjectCategory = "energy" | "data" | "ml";
export type CoverKind = "curve" | "bars" | "database" | "chart" | "network" | "document" | "dashboard" | "grid" | "hand" | "wave" | "bottles";

export interface Project {
  title: string;
  description: string;
  category: ProjectCategory;
  tools: string[];
  cover: CoverKind;
  code?: string;
  demo?: string;
  note?: string;
}

export interface Role {
  title: string;
  org: string;
  period: string;
  place: string;
  current?: boolean;
  points: string[];
}

export interface Degree {
  title: string;
  school: string;
  period: string;
  detail?: string;
}

export interface Content {
  lang: Lang;
  meta: { title: string; description: string };
  nav: { about: string; experience: string; projects: string; publications: string; contact: string; menu: string; close: string; skip: string; theme: string; switchTo: string };
  hero: {
    name: string;
    role: string;
    statement: string;
    intro: string;
    primary: string;
    cv: string;
    photoAlt: string;
    curveCaption: string;
    nowLabel: string;
  };
  about: {
    title: string;
    photoAlt: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    interestsTitle: string;
    interests: string[];
  };
  experience: {
    title: string;
    intro: string;
    now: string;
    roles: Role[];
    leadershipTitle: string;
    leadership: { period: string; text: string }[];
  };
  education: {
    title: string;
    intro: string;
    degrees: Degree[];
    coursesTitle: string;
    courses: Degree[];
  };
  skills: {
    title: string;
    intro: string;
    groups: { name: string; items: string[] }[];
  };
  projects: {
    title: string;
    intro: string;
    filters: { all: string; energy: string; data: string; ml: string };
    code: string;
    demo: string;
    more: string;
    items: Project[];
  };
  publications: {
    title: string;
    intro: string;
    items: { year: string; title: string; venue: string; url: string }[];
    submittedLabel: string;
    submitted: { year: string; text: string; venue: string }[];
    fundingLabel: string;
    funding: { period: string; title: string; detail: string; url: string }[];
    scholar: string;
    pressLabel: string;
    press: { title: string; outlet: string; url: string };
  };
  awards: {
    title: string;
    intro: string;
    honorsTitle: string;
    honors: { year: string; title: string; issuer: string }[];
    certsTitle: string;
    certs: { title: string; issuer: string; year?: string }[];
  };
  service: {
    title: string;
    intro: string;
    reviewTitle: string;
    reviews: { venue: string; years: string; role: string; proofs?: { label: string; url: string }[] }[];
    proofLabel: string;
  };
  contact: {
    title: string;
    text: string;
    email: string;
    linkedin: string;
    github: string;
    scholar: string;
    cv: string;
  };
  footer: { rights: string; top: string };
}
