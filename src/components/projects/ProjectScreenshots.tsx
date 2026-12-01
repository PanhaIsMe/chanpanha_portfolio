"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "@/content/projects";

export default function ProjectScreenshots({ slug, screenshots }: {
  slug: string;
  screenshots: NonNullable<Project["screenshots"]>;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = screenshots.length;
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
        <h4 id={`${slug}-screenshots`}>System screenshots</h4>
        <div className="project-screenshots-controls">
          <button type="button" aria-controls={trackId} onClick={() => move(-1)}>Previous</button>
          <span role="status">{activeIndex + 1} of {count}</span>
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
        {screenshots.map(({ file, label, alt, height }, index) => {
          const src = `/images/projects/${slug}/${file}`;
          return (
            <li key={file}>
              <a href={src} tabIndex={index === activeIndex ? undefined : -1}>
                <Image src={src} alt={alt} width={902} height={height} sizes="(min-width: 998px) 902px, 100vw" draggable={false} />
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
