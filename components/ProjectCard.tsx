import { Project } from "../lib/projects";

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const { title, category, description, highlights, tech, type, icon, image } =
    project;

  return (
    <div
      className="trm-blog-card project-card trm-scroll-animation"
      data-scroll
      data-scroll-offset={40}
    >
      {image ? (
        <a
          data-fancybox="portfolio"
          data-caption={title}
          href={image}
          aria-label={`View ${title} screenshot`}
          className={`trm-cover-frame project-cover ${
            type === "mobile" ? "project-cover-mobile" : ""
          }`}
        >
          <img src={image} alt={`${title} screenshot`} loading="lazy" />
        </a>
      ) : (
        <div className="trm-cover-frame project-cover project-cover-icon">
          <i className={`fas ${icon}`} aria-hidden="true" />
        </div>
      )}
      <div className="trm-card-descr">
        <div className="trm-label trm-label-light trm-mb-15">{category}</div>
        <h5 className="trm-mb-20">{title}</h5>
        <p className="trm-mb-20">{description}</p>
        <ul className="trm-list trm-mb-20">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="trm-label trm-label-color">{tech.join(" · ")}</div>
      </div>
    </div>
  );
};

export default ProjectCard;
