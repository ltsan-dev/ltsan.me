import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";

export type Project = {
  title: string;
  images?: StaticImageData[];
  display: "zine" | "gallery" | "single";
  caption?: string;
  conceptual: {
    label: string;
    text: ReactNode;
    stakeholders?: { stakeholder: string; harms: string; benefits: string }[];
  };
  empirical: {
    label: string;
    text: ReactNode;
    values?: ReactNode;
  };
  technical: {
    type?: string;
    label: string;
    text: ReactNode;
    features?: { feature: string; supports: string; hinders: string }[];
  };
  result_text?: string;
};