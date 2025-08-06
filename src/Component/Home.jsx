import React from 'react';

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h3>Hello, It's Me</h3>
        <h1>Parvathy Vasudevan</h1>
        <h3>And I'm a <span className="text">Frontend Developer</span></h3>
        <p>I am currently focusing on being a web developer.</p>
        <div className="home-sci">
          <a href="#home" style={{ '--i': 6 }}><i className='bx bxl-facebook-square'></i></a>
          <a href="#about" style={{ '--i': 7 }}><i className='bx bxl-instagram'></i></a>
          <a href="#skills" style={{ '--i': 8 }}><i className='bx bxl-github'></i></a>
          <a href="#contact" style={{ '--i': 9 }}><i className='bx bxl-linkedin-square'></i></a>
        </div>
        <a href="#about" className="btn-box">More About Me</a>
      </div>
    </section>
  );
};

export default Home;
