// TopicCard.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Tilt from "react-parallax-tilt";
import clsx from "clsx";
import { useReducedMotion } from "motion/react";

import { figtree } from "@/app/ui/fonts";
import vsdCSS from "@/app/ui/vsd.module.css";
import type { Project } from "../vsd.types";

const TRANS_MS = 250;

type TopicCardProps = {
  project: Project;
  number: number;
  selected: boolean;
  onSelect: () => void;
};

export function TopicCard({ project, number, selected, onSelect }: TopicCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const tiltEnabled = !shouldReduceMotion && (!isMobile || selected);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 580px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return; // ignore keys from the image button
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  }

  return (
    <div
      className={clsx(vsdCSS.cardContainer, { [vsdCSS.selected]: selected })}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="group"
      tabIndex={0}
      aria-label={`${project.title}. Press Enter or Space to read the write-up.`}
      data-selected={selected}
    >
      <Tilt
        tiltEnable={tiltEnabled}
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        perspective={3000}
        transitionSpeed={tiltEnabled ? TRANS_MS : 0}
        scale={tiltEnabled ? 1.02 : 1}
        glareEnable={tiltEnabled}
        glareMaxOpacity={0.3}
        glareBorderRadius="5px"
        className={vsdCSS.cardContainerTilt}
      >
        <div className={vsdCSS.cardFace}>
          <div className={vsdCSS.cardHeader}>
            <h1 className={figtree.className}>{project.title}</h1>
          </div>

            {project.images?.[0] && (
            <div className={vsdCSS.scDiv}>
                <Image src={project.images[(project.images.length === 3 ? 1 : 0)]} alt="" width={512} height={512} />
            </div>
            )}

          {project.caption && <p>{project.caption}</p>}

          <div className={vsdCSS.bottomTextDiv}>
            <span className={figtree.className}>{project.technical.type ?? ""}</span>
            <span className={figtree.className}>#{number}</span>
          </div>
        </div>
      </Tilt>
    </div>
  );
}