"use client";

import { useState } from "react";
import Link from "next/link";
import { BuildingProject } from "@/lib/types";
import CardContourGlow from "@/components/CardContourGlow";
import ExternalLink from "@/components/ExternalLink";

/* devLog hidden for now: flip to true once the first posts are published */
const DEVLOG_LINK_VISIBLE = false;

/* At rest a project is plain text on the page. On hover or keyboard focus a
   surface plate fades in behind it with a contour glow bleeding out around
   the plate's edges. */
const ProjectItem = ({ project }: { project: BuildingProject }) => {
  const [active, setActive] = useState(false);

  return (
    <li
      className="group relative"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setActive(false);
        }
      }}
    >
      {/* halo: painted before the plate in DOM order, so the plate's opaque
          fill covers it everywhere except the bled-out edges. The canvas only
          exists while the entry is active. The side bleed never
          exceeds the page padding at each width, so it cannot widen the
          page. */}
      <div
        aria-hidden="true"
        className="contour-halo pointer-events-none absolute -inset-x-6 -inset-y-[72px] opacity-0 transition-opacity duration-500 ease-out group-focus-within:opacity-100 group-hover:opacity-100 md:-inset-x-[76px] lg:-inset-x-16 xl:-inset-x-[76px]"
      >
        {active && <CardContourGlow />}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-4 rounded-lg border border-border bg-surface opacity-0 transition-opacity duration-300 ease-out group-focus-within:opacity-100 group-hover:opacity-100 sm:-inset-x-5"
      />
      <div className="relative flex gap-5">
        {project.icon && (
          /* Decorative — the title beside it already names the project.
             Icon art supplies its own fill and corner radius, so the only
             styling it needs is a hairline ring: a pale app icon on the
             light ground would otherwise lose its silhouette.
             The radius mirrors the artwork's own (rx 232 of 1024). */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.icon}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-[22.656%] ring-1 ring-border"
          />
        )}
        <div className="min-w-0">
          <h3 className="font-semibold">{project.title}</h3>
          <p className="mt-2 leading-relaxed">{project.description}</p>
          <p className="mt-3 text-sm text-muted">
            {project.technologies.join(", ")}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {project.github && (
              <li>
                <ExternalLink href={project.github}>
                  {project.title} on GitHub
                </ExternalLink>
              </li>
            )}
            {project.demo && (
              <li>
                <ExternalLink href={project.demo}>
                  {project.title} demo
                </ExternalLink>
              </li>
            )}
            {DEVLOG_LINK_VISIBLE && project.devLog && (
              <li>
                <Link href={project.devLog} className="link">
                  {project.title} dev log
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </li>
  );
};

export default ProjectItem;
