"use client";
import { FC, useContext, useEffect } from "react";
import { context } from "../../context/context";
import TrueManLayout from "../../layout/TrueManLayout";
import BlogCard from "../../components/BlogCard";
import { posts } from "../../lib/posts";

const Index: FC = () => {
  const { banner_image_function, page_info_function } = useContext(context);

  useEffect(() => {
    banner_image_function("/img/banner2.jpg");
    page_info_function("Notes on web<br>development", "blog", "blog");
  }, [banner_image_function, page_info_function]);

  return (
    <TrueManLayout>
      <div className="row">
        {posts.map((post) => (
          <BlogCard post={post} key={post.slug} />
        ))}
      </div>
    </TrueManLayout>
  );
};

export default Index;
