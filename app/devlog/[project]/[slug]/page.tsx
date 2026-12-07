import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllDevlogPosts,
  getDevlogPost,
  getDevlogProject,
  formatDevlogDate,
} from "@/lib/devlog";
import { DevlogBreadcrumb } from "@/components/devlog/DevlogBreadcrumb";
import { MdxContent } from "@/components/devlog/MdxContent";
import { getDevlogMdxComponents } from "@/components/devlog/mdxComponents";

const SITE_URL = "https://alexfrankcodes.com";

interface Props {
  params: Promise<{ project: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllDevlogPosts().map((post) => ({
    project: post.projectSlug,
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: projectSlug, slug } = await params;
  const post = getDevlogPost(projectSlug, slug);
  if (!post) return {};

  const url = `/devlog/${projectSlug}/${slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.summary,
      url,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function DevlogPostPage({ params }: Props) {
  const { project: projectSlug, slug } = await params;
  const post = getDevlogPost(projectSlug, slug);
  if (!post) notFound();
  const project = getDevlogProject(projectSlug);
  if (!project) notFound();

  const url = `${SITE_URL}/devlog/${projectSlug}/${slug}`;
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url,
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      name: "Alex Frank",
      url: SITE_URL,
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <DevlogBreadcrumb
        crumbs={[
          { label: "Devlog", href: "/devlog" },
          { label: project.title, href: `/devlog/${project.slug}` },
          { label: post.title },
        ]}
      />
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {post.title}
      </h1>
      <time
        dateTime={post.date}
        className="mt-3 block text-sm tabular-nums text-muted"
      >
        {formatDevlogDate(post.date)}
      </time>
      <div className="prose mt-10 max-w-none">
        <MdxContent
          source={post.content}
          components={getDevlogMdxComponents(project.slug, post.slug)}
        />
      </div>
    </article>
  );
}
