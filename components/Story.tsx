const Story: React.FC = () => {
  return (
    <div className="row">
      <div className="col-lg-12">
        {/* title */}
        <h5 className="trm-mb-40 trm-title-with-divider">
          My story <span data-number={1} />
        </h5>
        {/* quote */}
        <blockquote
          className="trm-scroll-animation"
          data-scroll=""
          data-scroll-offset={40}
        >
         I am a Software Developer with a Bachelor's in Computer Engineering. I build responsive, scalable web applications with React.js, Next.js and TypeScript, including core banking, ERP, POS and hotel management systems. I focus on clean code, smooth API integration and interfaces that are easy to use.
        </blockquote>
        {/* quote end */}
      </div>
    </div>
  );
};

export default Story;