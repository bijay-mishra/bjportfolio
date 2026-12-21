import ContactForm from "./ContactForm";

const ContactPopup: React.FC = () => {
  return (
    <div id="trm-order" className="trm-order">
      <div className="trm-popup-content">
        <img src="/img/popup.jpg" alt="Bijay Mishra" />
        <div className="trm-popup-form-frame">
          <h5 className="trm-mb-40">Write me a message</h5>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPopup;
