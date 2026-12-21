interface Service {
  icon: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: "fa-laptop-code",
    title: "Frontend Web Development",
    description:
      "Fast, responsive web applications built with React.js, Next.js and TypeScript.",
  },
  {
    icon: "fa-palette",
    title: "User Interface Implementation",
    description:
      "Turning designs into clean, easy to use screens that work well on mobile, tablet and desktop.",
  },
  {
    icon: "fa-building",
    title: "Business Applications",
    description:
      "Dashboards and modules for ERP, POS, core banking and hotel management systems.",
  },
  {
    icon: "fa-plug",
    title: "API Integration",
    description:
      "Connecting your frontend to backend APIs, with reliable data loading, forms and validation.",
  },
  {
    icon: "fa-shield-alt",
    title: "Secure Applications",
    description:
      "Secure application practices, with attention to data protection and API security.",
  },
  {
    icon: "fa-tools",
    title: "Testing and Maintenance",
    description:
      "Testing, debugging and improving existing web applications so they keep running smoothly.",
  },
];

const Services: React.FC = () => {
  return (
    <div className="row">
      <div className="col-lg-12">
        <h5 className="trm-mb-40 trm-mt-40 trm-title-with-divider">
          My Services <span data-number={3} />
        </h5>
      </div>
      {services.map((service) => (
        <div className="col-lg-6" key={service.title}>
          <div
            className="trm-service-icon-box trm-scroll-animation"
            data-scroll=""
            data-scroll-offset={40}
          >
            <div className="trm-service-content">
              <i className={`fas ${service.icon} service-icon`} />
              <h6 className="trm-mb-20">{service.title}</h6>
              <div className="trm-mb-20">{service.description}</div>
              <a
                data-fancybox=""
                href="#trm-order"
                className="trm-label trm-label-color"
              >
                Order now <i className="fas fa-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Services;
