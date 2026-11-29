"use client";

import Link from "next/link";
import { TopicCard } from "./Card";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import vsdCSS from "@/app/ui/vsd.module.css";
import { projects } from "../vsd.data";
import type { Project } from "../vsd.types";
import { Showcase } from "./Showcase";

export default function PortfolioPage() {
  const [project, setProject] = useState<Project | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={vsdCSS.mainContent}>
      <h1><Link href="/vsd">Value Sensitive Design</Link></h1>

      <div className={vsdCSS.statements}>
        {Object.entries(projects).map(([projectIndex, listedProject], i) => {
          const delay = i * 0.15;
          return (
            <motion.div
              key={projectIndex}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 40, rotate: -5 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, rotate: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.2, delay },
                      y: { type: "spring", stiffness: 100, damping: 20, delay },
                      rotate: { duration: 0.5, delay },
                    }
              }
            >
            <TopicCard
              project={listedProject}
              number={i + 1}
              selected={project === listedProject}
              onSelect={() => setProject(listedProject)}
            />
            </motion.div>
          );
        })}
      </div>

      {project !== null && (
        <section className={vsdCSS.result}>
          <h2>{project.title}</h2>
          <h3>1. Conceptual Investigation; {project.conceptual.label}</h3>
          {project.conceptual.text}
          {project.conceptual.stakeholders && (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="border border-gray-400 p-2">Stakeholders</th>
                  <th className="border border-gray-400 p-2">Harms</th>
                  <th className="border border-gray-400 p-2">Benefits</th>
                </tr>
              </thead>
              <tbody>
                {project.conceptual.stakeholders.map((row) => (
                  <tr key={row.stakeholder}>
                    <td className="border border-gray-400 p-2">{row.stakeholder}</td>
                    <td className="border border-gray-400 p-2">{row.harms}</td>
                    <td className="border border-gray-400 p-2">{row.benefits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <h3>2. Empirical Investigation; {project.empirical.label}</h3>
          {project.empirical.text}
          {project.empirical.values !== null && project.empirical.values}
          <h3>
            3. {project.technical.type} Technical Investigation; {project.technical.label}
          </h3>
          {project.technical.text}
          {project.technical.features && (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="border border-gray-400 p-2">Feature</th>
                  <th className="border border-gray-400 p-2">Supports</th>
                  <th className="border border-gray-400 p-2">Hinders</th>
                </tr>
              </thead>
              <tbody>
                {project.technical.features.map((row) => (
                  <tr key={row.feature}>
                    <td className="border border-gray-400 p-2">{row.feature}</td>
                    <td className="border border-gray-400 p-2">{row.supports}</td>
                    <td className="border border-gray-400 p-2">{row.hinders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h3>Result</h3>
          <p>{project.result_text}</p>
          <Showcase key={project.title} project={project} />
        </section>
      )}
    </div>
  );
}
