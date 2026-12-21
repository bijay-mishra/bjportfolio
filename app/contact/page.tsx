"use client";
import { FC, useContext, useEffect } from "react";
import TrueManLayout from "../../layout/TrueManLayout";
import ContactForm from "../../components/ContactForm";
import { context } from "../../context/context";
import { contact } from "../../lib/contact";

const Index: FC = () => {
  const { banner_image_function, page_info_function } = useContext(context);

  useEffect(() => {
    banner_image_function("/img/banner2.jpg");
    page_info_function("Let's work<br>together", "contact", "contact");
  }, []);

  return (
    <TrueManLayout>
      <div className="row">
        <div className="col-lg-6">
          <div className="trm-service-icon-box trm-scroll-animation trm-active-el" data-scroll data-scroll-offset={40}>
            <div className="trm-service-content">
              <i className="fas fa-phone service-icon" />
              <h6 className="trm-mb-20">Call</h6>
              <div className="trm-mb-15">
                <div className="trm-label">Phone:</div>
                <a className="trm-text-sm" href={contact.phoneLink}>{contact.phone}</a>
              </div>
              <div>
                <div className="trm-label">Location:</div>
                <span className="trm-text-sm">{contact.location}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="trm-service-icon-box trm-scroll-animation trm-active-el" data-scroll data-scroll-offset={40}>
            <div className="trm-service-content">
              <i className="fas fa-envelope service-icon" />
              <h6 className="trm-mb-20">Write</h6>
              <div className="trm-mb-15">
                <div className="trm-label">Email:</div>
                <a className="trm-text-sm" href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <div>
                <div className="trm-label">LinkedIn:</div>
                <a className="trm-text-sm" href={contact.linkedin} target="_blank" rel="noopener noreferrer">Bijay Mishra</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12">
          <h5 className="trm-mb-40 trm-title-with-divider">
            Get in touch <span data-number={1} />
          </h5>
        </div>
        <div className="col-lg-12">
          <div className="trm-contact-card">
            <ContactForm />
          </div>
        </div>
      </div>
    </TrueManLayout>
  );
};

export default Index;
