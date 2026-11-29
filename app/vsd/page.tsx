"use client"

import vsdCSS from '@/app/ui/vsd.module.css';
import clsx from 'clsx';
import { useState, useEffect, useRef } from 'react';
import { Project } from './vsd.types';
import { projects } from './vsd.data';
import Image from 'next/image';


export default function Page() {
  const [project, setProject] = useState<Project | null>(null);

  function handleStatement(diffProject: Project) {
    setProject(diffProject);
  }

  return <>
  <div className={clsx(vsdCSS.mainContent)}>
    <h1>Value Sensitive Design</h1>
    <div className={vsdCSS.quote}>
      <p>
        "Pioneered in the 1990s, value sensitive design seeks to provide theory and
        method to account for human values in a principled and systematic manner
        throughout the design process. Central to this approach is engaging our moral
        and technical imaginations."
      </p>
      <p> - University of Washington VSD Lab, vsdesign.org</p>
    </div>
    <div className={vsdCSS.introduction}>
      <h2>Introduction</h2>
      <p>
        Over the course of 3 months, I practiced Value Sensitive Design principles, theories and methods.
        One of the main theoretical constructs is the Tripartite Methodology: showing that Conceptual, 
        Empirical, and Technical Investigations build off of one each other to build a good product. 
      </p>
      <ul className="list-disc pl-6">
        <li>Conceptual Investigations focus on exploring values, solidifying concrete values related to the project,
        and taking a look at the people involved with the project.</li>
        <li>Empirical Investigations investigate how stakeholders relate to the technology: values, 
        tensions, priorities, etc. </li>
        <li>Technical Investigations researches the technology itself as a unit of analysis: how does the technology affect
        human values? Usually done in two approaches- a retrospective analysis (looking at a past technology), or prospective analysis (looking at a future technology)</li>
      </ul>
      <p className={vsdCSS.selectText}>To explain my work with VSD methods, pricipals, and the Tripartite Methodology, please select a topic: </p>
    </div>
    <div className={vsdCSS.statements}>
      {Object.entries(projects).map(([projIndex, diffProject]) => (
        <button key={projIndex} type="button"
          aria-pressed={project === diffProject}
          onClick={() => handleStatement(diffProject)}>
          "{diffProject.title}"
        </button>
      ))}
    </div>
    {project !== null &&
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
      {project?.empirical?.values !== null && project.empirical.values}
      <h3>3. {project.technical.type} Technical Investigation; {project.technical.label}</h3>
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
      <div className={vsdCSS.result_images}>
        {project.images?.map((img, i) => (
          <Image key={i} src={img} width={512} height={512} alt="" />
        ))}
      </div>
    </section>
    }
  </div>
  </>
}