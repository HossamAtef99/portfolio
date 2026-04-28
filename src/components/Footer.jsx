import { Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faXTwitter, faLinkedinIn, faGithub } from '@fortawesome/free-brands-svg-icons';

const contactInfo = [
  { icon: faEnvelope,    label: 'houssamelbatrawy@gmail.com' },
  { icon: faPhone,       label: '+20 109 698 4941' },
  { icon: faLocationDot, label: 'Menofia, Egypt' },
];

const socialLinks = [
  { icon: faFacebookF,  url: 'https://facebook.com',  name: 'Facebook' },
  { icon: faXTwitter,   url: 'https://x.com',         name: 'X (Twitter)' },
  { icon: faLinkedinIn, url: 'https://linkedin.com',   name: 'LinkedIn' },
  { icon: faGithub,     url: 'https://github.com',     name: 'GitHub' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-dark text-white py-5">
      <div className="container">
        <div className="row text-center text-md-start">


          <div className="col-md-6 mb-4 mb-md-0">
            <h3 className="fw-bold mb-4">Contact Me</h3>
            {contactInfo.map((item) => (
              <p key={item.label} className="mb-2">
                <FontAwesomeIcon icon={item.icon} className="me-2 text-primary" />
                {item.label}
              </p>
            ))}
          </div>


          <div className="col-md-6 text-md-end">
            <h4 className="fw-bold mb-4">Follow Me</h4>
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              {socialLinks.map((link) => (
                <Button
                  key={link.name}
                  variant="outline-light"
                  className="social-btn"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                >
                  <FontAwesomeIcon icon={link.icon} />
                </Button>
              ))}
            </div>
          </div>

        </div>

        <hr className="my-5 border-secondary" />

        <p className="text-center text-muted mb-0">
          &copy; {year} Hossam. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
