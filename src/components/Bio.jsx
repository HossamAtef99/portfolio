import { Image } from 'react-bootstrap';
import whatsappImg from '../assets/WhatsApp2.jpeg';

const Bio = () => {
  return (
    <section id="bio" className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0 d-flex justify-content-center">
            <Image
              src={whatsappImg}
              alt="Hossam"
              fluid
              rounded
              className="shadow-sm"
              style={{ maxHeight: '400px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold mb-4">About Me</h2>
            <p className="text-muted mb-4">
              I am a dedicated web developer with a strong focus on building clean, user-friendly, and efficient web solutions.
              My journey in tech began with a curiosity about how things work on the internet, which led me to dive deep into front-end and back-end development.
            </p>
            <p className="text-muted mb-5">
              I believe in continuous learning and staying updated with the latest industry trends to deliver high-quality code and exceptional user experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bio;
