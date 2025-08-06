import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-top">
        <a href="#" className="logo">Portfolio</a>
      </div>
      <nav className="navbar">
        <a href="#home" style={{ '--i': 1 }} className="active">Home</a>
        <a href="#about" style={{ '--i': 2 }}>About</a>
        <a href="#skills" style={{ '--i': 3 }}>Skill</a>
        
       
      </nav>
    </header>
  );
};

export default Header;

