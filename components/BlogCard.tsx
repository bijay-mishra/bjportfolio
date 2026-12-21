import Link from "next/link";
import { Post, readingMinutes } from "../lib/posts";

const BlogCard: React.FC<{ post: Post }> = ({ post }) => {
  const href = `/blog/${post.slug}`;

  return (
    <div className="col-lg-6 project-col">
      <div
        className="trm-blog-card project-card trm-scroll-animation"
        data-scroll
        data-scroll-offset={40}
      >
        <Link href={href} className="trm-cover-frame" tabIndex={-1} aria-hidden="true">
          <img src={post.image} alt="" />
        </Link>
        <div className="trm-card-descr">
          <div className="trm-label trm-label-light trm-mb-20">{post.category}</div>
          <h5 className="trm-mb-20">
            <Link href={href}>{post.title}</Link>
          </h5>
          <p>{post.summary}</p>
          <div className="trm-divider trm-mb-20 trm-mt-20" />
          <ul className="trm-card-data trm-label">
            <li>Bijay Mishra</li>
            <li>{readingMinutes(post)} min read</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
