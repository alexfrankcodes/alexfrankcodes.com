import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDevlogProject,
  getDevlogProjects,
  getPostsForProject,
  formatDevlogDate,
} from "@/lib/devlog";
import { DevlogBreadcrumb } from "@/components/devlog/DevlogBreadcrumb";

interface Props {
  params: Promise<{ project: string }>;
}

export function generateStaticParams() {
  return getDevlogProjects().map((project) => ({ project: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: projectSlug } = await params;
  const project = getDevlogProject(projectSlug);
  if (!project) return {};

  const title = `${project.title} Devlog`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/devlog/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      url: `/devlog/${project.slug}`,
      type: "website",
    },
  };
}

export default async function DevlogProjectPage({ params }: Props) {
  const { project: projectSlug } = await params;
  const project = getDevlogProject(projectSlug);
  if (!project) notFound();
  const posts = getPostsForProject(project.slug);

  return (
    <div>
      <DevlogBreadcrumb
        crumbs={[{ label: "Devlog", href: "/devlog" }, { label: project.title }]}
      />
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-3 max-w-lg leading-relaxed">{project.description}</p>

      {posts.length === 0 ? (
        <p className="mt-10 border-t border-border pt-8 text-muted">
          No entries yet.
        </p>
      ) : (
        <ul className="mt-10 border-t border-border">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-border py-8">
              <time
                dateTime={post.date}
                className="text-sm tabular-nums text-muted"
              >
                {formatDevlogDate(post.date)}
              </time>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                <Link
                  href={`/devlog/${project.slug}/${post.slug}`}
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
