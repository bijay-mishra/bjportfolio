import { posts } from "../lib/posts";
import BlogCard from "./BlogCard";
import { SHOW_TESTIMONIALS } from "./Testimonials";

const Publications: React.FC = () => {
  return (
    <div className="row">
      <div className="col-lg-12">
        <h5 className="trm-mb-40 trm-title-with-divider">
          Latest Articles <span data-number={SHOW_TESTIMONIALS ? 6 : 5} />
        </h5>
      </div>
      {posts.slice(0, 2).map((post) => (
        <BlogCard post={post} key={post.slug} />
      ))}
    </div>
  );
};

export default Publications;
