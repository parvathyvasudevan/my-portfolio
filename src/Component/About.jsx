import React from 'react';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-text">
        <h2>About <span>Me</span></h2>
        <h4>Web Developer</h4>
        <p>I became a web developer by first building a strong foundation in HTML, CSS, and JavaScript through online tutorials and interactive coding platforms. As my interest grew, I started creating small personal projects, such as simple websites and interactive web pages, to practice my skills. I then learned about responsive design, version control with Git, and popular frameworks like React and Bootstrap. To deepen my understanding, I completed several online courses and participated in coding challenges. Collaborating on open-source projects and freelancing helped me gain real-world experience and improve my problem-solving abilities. Over time, my portfolio grew, and I became confident in my ability to design and develop dynamic, user-friendly websites.</p>
        <a href="#skills" className="btn-box">More About Me</a>
      </div>
    </section>
  );
};

export default About;