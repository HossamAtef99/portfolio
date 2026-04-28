import { faHtml5, faCss3Alt, faJs, faReact, faBootstrap, faPython, faPostgresql, } from '@fortawesome/free-brands-svg-icons';
import { faServer } from '@fortawesome/free-solid-svg-icons';

const skills = [
  { name: 'HTML5', icon: faHtml5, color: 'text-danger', level: 95 },
  { name: 'CSS3', icon: faCss3Alt, color: 'text-primary', level: 90 },
  { name: 'JavaScript', icon: faJs, color: 'text-warning', level: 92 },
  { name: 'React', icon: faReact, color: 'text-info', level: 92 },
  { name: 'Bootstrap', icon: faBootstrap, color: 'text-purple', level: 80 },
  { name: 'Python', icon: faPython, color: 'text-primary', level: 84 },
  { name: 'Django', icon: faServer, color: 'text-success', level: 87 },
  { name: 'PostgreSQL', icon: faPostgresql, color: 'text-info', level: 80 },];

function Skills() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Technical Skills</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="bg-white p-4 rounded-4 shadow-sm">
              <h5 className="text-center mb-4 fw-bold text-secondary">
                Proficiency Overview
              </h5>
              {skills.map((skill) => (
                <div key={skill.name} className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>
                      {skill.name}
                    </span>
                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="progress" style={{ height: '10px' }}>
                    <div
                      className="progress-bar bg-secondary"
                      role="progressbar"
                      style={{ width: `${skill.level}%` }}
                      aria-valuenow={skill.level}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section >
  );
}

export default Skills;
