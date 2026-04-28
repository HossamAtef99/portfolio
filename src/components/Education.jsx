import { Card, Badge } from 'react-bootstrap';

const educationData = [
  {
    degree: 'Faculty of Commerce',
    institution: 'Tanta University',
    year: '2020 – 2024',
  },
  {
    degree: 'Full Stack Web Development',
    institution: 'ITI (Information Technology Institute)',
    year: 'Jan 2026 – Jun 2026',
    description:
      'Intensive training program in modern web stacks including React, Django, Node.js,SQL,Python,JavaScript,GitHub and others.',
  },
];

function Education() {
  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Education</h2>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {educationData.map((edu) => (
              <Card key={edu.degree} className="border-0 shadow-sm mb-4 p-4">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <h4 className="fw-bold mb-0 text-primary">{edu.degree}</h4>
                    <Badge bg="secondary">{edu.year}</Badge>
                  </div>
                  <h5 className="mb-2 text-dark">{edu.institution}</h5>
                  {edu.description && (
                    <p className="text-muted mb-0">{edu.description}</p>
                  )}
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
