"use client";
import { useState } from "react";
import { contact } from "../lib/contact";

/** Opens the visitor's email app with the message already filled in. */
const ContactForm: React.FC = () => {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const text = String(data.get("text")).trim();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${text}\r\n\r\n${name}\r\n${email}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" type="text" placeholder="Name" aria-label="Name" autoComplete="name" required />
      <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
      <textarea name="text" rows={6} placeholder="Message" aria-label="Message" required />
      <button type="submit" className="trm-btn">
        Send <i className="fas fa-arrow-right" />
      </button>
      <div className="trm-text-sm trm-mt-20" role="status">
        {opened ? (
          <>
            Your email app should now be open with your message. Press send
            there to finish. If nothing opened, write to me at{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </>
        ) : (
          "This opens your email app with the message ready to send."
        )}
      </div>
    </form>
  );
};

export default ContactForm;
