"use client";

import { FC, useContext, useEffect } from "react";
import { context } from "../../context/context";
import TrueManLayout from "../../layout/TrueManLayout";

interface Entry {
  title: string;
  place: string;
  period: string;
  description: string;
  certificate?: string;
}

const experience: Entry[] = [
  {
    title: "Software Developer",
    place: "Kathmandu, Nepal",
    period: "Apr 2025 - Present",
    description:
      "Develop and maintain scalable web applications with React.js, Next.js and TypeScript. Work on core banking, ERP, POS and hotel management systems, focusing on frontend development, API integration and user experience.",
  },
  {
    title: "Frontend Developer",
    place: "Lalitpur, Nepal",
    period: "Sep 2024 - Mar 2025",
    description:
      "Developed responsive web applications with React.js and Next.js. Built UI components and application features for client projects and enterprise applications, including Finmax SalesApp Web.",
  },
];

const skills = [
  { title: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6/7)"] },
  { title: "Styling and state", items: ["HTML5", "CSS3", "Bootstrap", "Redux"] },
  { title: "Tools and teamwork", items: ["Git", "GitHub", "GitLab", "Team collaboration"] },
];

const education: Entry[] = [
  {
    title: "Bachelor of Computer Engineering",
    place: "Universal Engineering and Science College, Lalitpur",
    period: "Sep 2019 - Aug 2024",
    description:
      "Bachelor's degree in computer engineering, the base for my work as a software developer.",
  },
  {
    title: "Higher Secondary (+2)",
    place: "Takshashila Academy Secondary School, Kathmandu",
    period: "Jul 2016 - Aug 2018",
    description: "Completed under the National Examination Board.",
  },
  {
    title: "School Leaving Certificate",
    place: "Shree Thalchour Secondary School, Bajhang",
    period: "May 2004 - Apr 2015",
    description: "Completed secondary school with the School Leaving Certificate (SLC).",
  },
  {
    title: "Full Stack using MERN",
    place: "Dursikshya Educational Network, Kathmandu",
    period: "Certificate, July 2023",
    description:
      "90-hour training in MongoDB, Express.js, React.js and Node.js, completed with the grade Excellent.",
    certificate: "/files/diploma.jpg",
  },
];

const languages = [
  { title: "Nepali", level: "Native", progress: 100 },
  { title: "English", level: "Full professional", progress: 90 },
  { title: "Hindi", level: "Professional working", progress: 70 },
];

const EntryCard: FC<{ entry: Entry }> = ({ entry }) => (
  <div className="col-lg-6 project-col">
    <div
      className="trm-service-icon-box resume-card trm-scroll-animation trm-active-el"
      data-scroll
      data-scroll-offset={40}
    >
      <h6 className="trm-mb-15">{entry.title}</h6>
      <p className="trm-mb-15">{entry.place}</p>
      <div className="trm-text-sm trm-accent-color trm-mb-15">
        <i>{entry.period}</i>
      </div>
      <div>{entry.description}</div>
      {entry.certificate && (
        <a
          data-fancybox
          href={entry.certificate}
          className="trm-label trm-label-color resume-link"
        >
          View certificate <i className="fas fa-arrow-right" />
        </a>
      )}
    </div>
  </div>
);

const Heading: FC<{ title: string; number: number }> = ({ title, number }) => (
  <div className="col-lg-12">
    <h5 className="trm-mb-40 trm-title-with-divider">
      {title} <span data-number={number} />
    </h5>
  </div>
);

const Index: FC = () => {
  const { banner_image_function, page_info_function } = useContext(context);

  useEffect(() => {
    banner_image_function("/img/banner2.jpg");
    page_info_function("Experience<br>and skills", "resume", "resume");
  }, []);

  return (
    <TrueManLayout>
      {/* Work experience. No heading: the first cards overlap the banner */}
      <div className="row">
        {experience.map((entry) => (
          <EntryCard entry={entry} key={entry.title} />
        ))}
      </div>

      <div className="row">
        <Heading title="Skills" number={1} />
        <div className="col-lg-12">
          <div className="trm-card">
            <div className="row">
              {skills.map((group) => (
                <div key={group.title} className="col-lg-4">
                  <h6 className="trm-mb-20">{group.title}</h6>
                  <ul className="trm-list trm-mb-20">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <Heading title="Education and training" number={2} />
        {education.map((entry) => (
          <EntryCard entry={entry} key={entry.title} />
        ))}
      </div>

      <div className="row">
        <Heading title="Languages" number={3} />
        {languages.map((language) => (
          <div key={language.title} className="col-lg-4">
            <div
              className="trm-skill-card trm-scroll-animation trm-active-el"
              data-scroll
              data-scroll-offset={40}
            >
              <h6 className="trm-mb-15">{language.title}</h6>
              <div className="trm-label trm-label-light trm-mb-15">{language.level}</div>
              <div className="trm-progressbar-frame">
                <div className={`trm-progressbar p${language.progress}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </TrueManLayout>
  );
};

export default Index;
