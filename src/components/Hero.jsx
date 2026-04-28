import { Button } from 'react-bootstrap';

function Hero() {
  return (
    <section className="bg-dark text-white text-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h1 className="display-3 fw-bold mb-3">
              Hello, I'm <span className="text-primary">Hossam</span>
            </h1>
            <p className="lead mb-5">
              A passionate Web Developer creating modern and responsive web applications.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button href="#bio" variant="primary" size="lg" className="px-4">
                Learn More
              </Button>
              <Button href="#contact" variant="outline-light" size="lg" className="px-4">
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
