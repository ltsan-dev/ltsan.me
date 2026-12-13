// Showcase.tsx
"use client";

import Image from "next/image";
import type { Project } from "../vsd.types";
import { Zine } from "./Zine";
import vsdCSS from "@/app/ui/vsd.module.css";

export function Showcase({ project }: { project: Project }) {
  const images = project.images ?? [];

  return (
    <div className={vsdCSS.showcase}>
      {project.display === "zine" && <Zine images={images} />}

      {project.display === "gallery" && (
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))` }}
        >
          {images.map((img, i) => (
            <Image
              key={i}
              src={img}
              alt={`${project.title}, image ${i + 1}`}
              sizes="(max-width: 1200px) 33vw, 400px"
              className="h-auto w-full"
            />
          ))}
        </div>
      )}

      {project.display === "single" && images[0] && (
        <Image
          src={images[0]}
          alt={project.title}
          sizes="(max-width: 1200px) 95vw, 1100px"
          className="mx-auto h-auto max-h-[70vh] w-auto max-w-full"
        />
      )}

      {project.caption && <p className="mt-4 text-sm">{project.caption}</p>}
    </div>
  );
}