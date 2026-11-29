import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

export type Project = {
  title: string;
  images?: StaticImageData[];
  display: "zine" | "gallery" | "single";
  caption?: string;
  conceptual: { label: string; text: ReactNode; stakeholders?: { stakeholder: string; harms: string; benefits: string }[]; };
  empirical: { label: string; text: ReactNode; values?: ReactNode };
  technical: { type: "Retroactive" | "Proactive"; label: string; text: ReactNode; features?: { feature: string; supports: string; hinders: string }[];};
  result_text: string;
};