export interface StackGroup {
  name: string;
  substacks: string[];
}

export type StackItem = string | StackGroup;

export interface Experience {
  position: string;
  company: string;
  from: Temporal.PlainYearMonth;
  to: Temporal.PlainYearMonth | null;
  stack: StackItem[];
  bullets: string[];
}

export interface Education {
  university: string;
  degree: string;
  course: string;
  from: Temporal.PlainYearMonth;
  to: Temporal.PlainYearMonth;
}

export interface Language {
  name: string;
  level: string;
}

export interface CV {
  name: string;
  mail: string;
  github: string;
  linkedin: string;
  location: string;
  experiences: Experience[];
  educations: Education[];
  languages: Language[];
}
