import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="tel:+918791543176"
                data-cursor="disable"
              >
                +91 87915 43176
              </a>
            </p>
            <p>
              <a
                href="mailto:H4harish.6@gmail.com"
                data-cursor="disable"
              >
                H4harish.6@gmail.com
              </a>
            </p>
            <p>Hapur, Uttar Pradesh 201302, India</p>
            <h4>Education</h4>
            <p>
              MCA — ABES Engineering College, Ghaziabad (AKTU Lucknow) — 2016–2018,
              74%
            </p>
            <p>
              BCA — BITS Institute, Ghaziabad (CCS University Meerut) — 2013–2016,
              65%
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://www.linkedin.com/in/harish-kumar-06b776226/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Portfolio <br /> by <span>Harish Kumar</span>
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
