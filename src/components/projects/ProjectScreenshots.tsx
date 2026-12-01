"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { Project } from "@/content/projects";

export default function ProjectScreenshots({ slug, screenshots, children }: {
  slug: string;
  screenshots: NonNullable<Project["screenshots"]>;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = screenshots.length + 1;
  const trackId = `${slug}-screenshot-track`;

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const currentIndex = Math.round(track.scrollLeft / track.clientWidth);
    const nextIndex = (currentIndex + direction + count) % count;
    track.scrollTo({ left: nextIndex * track.clientWidth });
  }

  return (
    <section className="project-screenshots" aria-labelledby={`${slug}-screenshots`}>
      <div className="project-screenshots-header">
        <p id={`${slug}-screenshots`}>Project gallery</p>
        <div className="project-screenshots-controls">
          <button type="button" aria-controls={trackId} onClick={() => move(-1)}>Previous</button>
          <span role="status" aria-atomic="true">{activeIndex + 1} of {count}</span>
          <button type="button" aria-controls={trackId} onClick={() => move(1)}>Next</button>
        </div>
      </div>
      <ul
        id={trackId}
        ref={trackRef}
        onScroll={({ currentTarget }) => {
          const index = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
          setActiveIndex(Math.min(count - 1, Math.max(0, index)));
        }}
      >
        <li inert={activeIndex !== 0}>{children}</li>
        {screenshots.map(({ file, label, alt, height }, index) => {
          const src = `/images/projects/${slug}/${file}`;
          return (
            <li key={file} inert={activeIndex !== index + 1}>
              <a href={src}>
                <Image src={src} alt={alt} width={902} height={height} sizes="(max-width: 760px) 100vw, (max-width: 1296px) 50vw, 607px" draggable={false} />
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
