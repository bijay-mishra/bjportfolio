import type { Metadata } from "next";
import BlogPost from "../../../components/BlogPost";
import { posts } from "../../../lib/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Any other address under /blog shows the 404 page.
export const dynamicParams = false;

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return { title: `${post?.title} | Bijay Mishra`, description: post?.summary };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <BlogPost slug={slug} />;
}
