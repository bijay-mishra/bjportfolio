"use client";
import { useContext, useEffect, FC } from "react";
import { context } from "../../context/context";
import TrueManLayout from "../../layout/TrueManLayout";
import ProjectCard from "../../components/ProjectCard";
import { mobileProjects, webProjects } from "../../lib/projects";

const Index: FC = () => {
  const { banner_image_function, page_info_function } = useContext(context);
  useEffect(() => {
    banner_image_function("/img/banner2.jpg");
    page_info_function("Projects I have<br>worked on", "portfolio", "portfolio");
  }, []);

  return (
    <TrueManLayout>
      {/* No heading here: the first cards overlap the banner */}
      <div className="row">
        {webProjects.map((project) => (
          <div className="col-lg-6 project-col" key={project.title}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      <div className="row">
        <div className="col-lg-12">
          <h5 className="trm-mb-40 trm-title-with-divider">
            Mobile Apps <span data-number={mobileProjects.length} />
          </h5>
        </div>
        {mobileProjects.map((project) => (
          <div className="col-lg-6 project-col" key={project.title}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </TrueManLayout>
  );
};

export default Index;
