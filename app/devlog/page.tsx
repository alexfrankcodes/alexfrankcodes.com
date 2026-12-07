import type { Metadata } from "next";
import Link from "next/link";
import { getAllDevlogPosts, getDevlogProjects, formatDevlogDate } from "@/lib/devlog";

const DESCRIPTION =
  "Process notes from projects Alex is building: decisions, dead ends, and how things actually got made.";

export const metadata: Metadata = {
  title: "Devlog",
  description: DESCRIPTION,
  alternates: {
    canonical: "/devlog",
    types: { "application/rss+xml": "/devlog/feed.xml" },
  },
  openGraph: {
    title: "Devlog",
    description: DESCRIPTION,
    url: "/devlog",
    type: "website",
  },
};

export default function DevlogIndexPage() {
  const posts = getAllDevlogPosts();
  const projects = getDevlogProjects();
  const projectTitle = (slug: string) =>
    projects.find((project) => project.slug === slug)?.title ?? slug;

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Devlog
      </h1>
      <p className="mt-3 max-w-lg leading-relaxed">
        Process notes from projects in progress: decisions, dead ends, and how
        things actually got made.
      </p>
      {posts.length === 0 ? (
        <p className="mt-10 border-t border-border pt-8 text-muted">
          No entries yet. The first ones are on the way.
        </p>
      ) : (
        <ul className="mt-10 border-t border-border">
          {posts.map((post) => (
            <li
              key={`${post.projectSlug}/${post.slug}`}
              className="border-b border-border py-8"
            >
              <p className="text-sm text-muted">
                <time dateTime={post.date} className="tabular-nums">
                  {formatDevlogDate(post.date)}
                </time>{" "}
                in{" "}
                <Link
                  href={`/devlog/${post.projectSlug}`}
                  className="link"
                >
                  {projectTitle(post.projectSlug)}
                </Link>
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                <Link
                  href={`/devlog/${post.projectSlug}/${post.slug}`}
                  className="transition-colors duration-150 hover:text-accent"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 leading-relaxed">{post.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
