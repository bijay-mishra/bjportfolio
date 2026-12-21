"use client";
import Link from "next/link";
import { useContext, useEffect } from "react";
import { context } from "../context/context";
import TrueManLayout from "../layout/TrueManLayout";
import { Block, posts, readingMinutes } from "../lib/posts";
import BlogCard from "./BlogCard";

const renderBlock = (block: Block, index: number) => {
  switch (block.type) {
    case "h":
      return <h5 key={index}>{block.text}</h5>;
    case "code":
      return (
        <pre key={index}>
          <code>{block.text}</code>
        </pre>
      );
    case "list":
      return (
        <ul className="trm-list" key={index}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    default:
      return <p key={index}>{block.text}</p>;
  }
};

const BlogPost: React.FC<{ slug: string }> = ({ slug }) => {
  const { banner_image_function, page_info_function } = useContext(context);
  const post = posts.find((item) => item.slug === slug)!;
  const more = posts.filter((item) => item.slug !== slug).slice(0, 2);

  useEffect(() => {
    banner_image_function("/img/banner2.jpg");
    page_info_function(post.title, post.category, "blog");
  }, [post, banner_image_function, page_info_function]);

  return (
    <TrueManLayout>
      <article className="trm-card blog-article">
        <div className="trm-label trm-label-light trm-mb-20">
          By Bijay Mishra · {readingMinutes(post)} min read
        </div>
        {post.content.map(renderBlock)}
        <Link href="/blog" className="trm-label trm-label-color">
          <i className="fas fa-arrow-left" /> All articles
        </Link>
      </article>
      <div className="row">
        <div className="col-lg-12">
          <h5 className="trm-mb-40 trm-title-with-divider">
            More articles <span data-number={more.length} />
          </h5>
        </div>
        {more.map((item) => (
          <BlogCard post={item} key={item.slug} />
        ))}
      </div>
    </TrueManLayout>
  );
};

export default BlogPost;
