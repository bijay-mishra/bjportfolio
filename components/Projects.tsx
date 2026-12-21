import { webProjects } from "../lib/projects";

const Projects: React.FC = () => {
  return (
    <div className="row" id="projects">
      <div className="col-lg-12">
        <h5 className="trm-mb-40 trm-mt-40 trm-title-with-divider">
          My Projects <span data-number={2} />
        </h5>
      </div>
      {webProjects.map((project) => (
        <div className="col-lg-6" key={project.title}>
          <div
            className="trm-service-icon-box trm-scroll-animation"
            data-scroll=""
            data-scroll-offset={40}
          >
            <div className="trm-service-content">
              <h6 className="trm-mb-20">{project.title}</h6>
              <div className="trm-mb-20">{project.description}</div>
              <div className="trm-label trm-label-color">
                {[project.category, ...project.tech].join(" · ")}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
