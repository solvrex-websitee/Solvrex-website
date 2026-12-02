import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  BLOGS,
  getBlog,
  BlogDetailPage,
  JsonLd,
  pageMetadata,
  articleLd,
} from "@solvrex/ui";

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blogs/${slug}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) notFound();
  return (
    <>
      <JsonLd
        data={articleLd({
          title: post.title,
          description: post.description,
          path: `/blogs/${slug}`,
        })}
      />
      <BlogDetailPage post={post} />
    </>
  );
}
