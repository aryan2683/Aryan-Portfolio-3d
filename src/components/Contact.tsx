import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { education } from "../data/experience";
import { links } from "../data/links";
import { profile } from "../data/profile";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a href={`mailto:${links.email}`} data-cursor="disable">
                Email — {links.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${links.phone.replace(/\s/g, "")}`}
                data-cursor="disable"
              >
                Phone — {links.phone}
              </a>
            </p>
            <h4>Education</h4>
            {education.map((item) => (
              <p key={item.id}>
                {item.degree}, {item.institution} — {item.period}
              </p>
            ))}
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            {links.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                {social.label} <MdArrowOutward />
              </a>
            ))}
            <a
              href={`mailto:${links.email}`}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{profile.fullName}</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
