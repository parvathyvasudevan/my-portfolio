import React from 'react';

const Skills = () => {
  return (
    <section id="skills">
      <div className="container1" id="TechnicalSkills">
        <h1 className="heading1">Technical Skills</h1>
        <div className="Technical-bars">
          <div className="bar"><i className='bx bxl-html5' style={{ color: '#26cbe4' }}></i><div className="info"><span>HTML</span></div><div className="progress-line HTML"><span></span></div></div>
          <div className="bar"><i className='bx bxl-css3' style={{ color: '#219a27' }}></i><div className="info"><span>CSS</span></div><div className="progress-line CSS"><span></span></div></div>
          <div className="bar"><i className='bx bxl-javascript' style={{ color: '#323da2' }}></i><div className="info"><span>JavaScript</span></div><div className="progress-line JavaScript"><span></span></div></div>
          <div className="bar"><i className='bx bxl-kubernetes' style={{ color: '#c9c60d' }}></i><div className="info"><span>DevOps</span></div><div className="progress-line Devops"><span></span></div></div>
          <div className="bar"><i className='bx bxl-python' style={{ color: '#328ea2' }}></i><div className="info"><span>Python</span></div><div className="progress-line Python"><span></span></div></div>
          <div className="bar"><i className='bx bxl-react' style={{ color: '#8ca232' }}></i><div className="info"><span>React</span></div><div className="progress-line React"><span></span></div></div>
        </div>
      </div>

      <div className="container1" id="ProfessionalSkills">
        <h1 className="heading1">Professional Skills</h1>
        <div className="radial-bars">
          <svg width="200" viewBox="0 0 200 200">
            <circle className="progress-bar" cx="100" cy="100" r="80" />
            <circle className="path path-1" cx="100" cy="100" r="80" />
          </svg>
          <div className="percentage">90%</div>
          <div className="text">Creativity</div>
        </div>
        <div className="radial-bars">
          <svg width="200" viewBox="0 0 200 200">
            <circle className="progress-bar" cx="100" cy="100" r="80" />
            <circle className="path path-2" cx="100" cy="100" r="80" />
          </svg>
          <div className="percentage">80%</div>
          <div className="text">Communication</div>
        </div>
        <div className="radial-bars">
          <svg width="200" viewBox="0 0 200 200">
            <circle className="progress-bar" cx="100" cy="100" r="80" />
            <circle className="path path-3" cx="100" cy="100" r="80" />
          </svg>
          <div className="percentage">85%</div>
          <div className="text">Problem Solving</div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
