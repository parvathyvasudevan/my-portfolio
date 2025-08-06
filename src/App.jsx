import React from 'react';
import './index.css';
import Header from './Component/Header.jsx';
import Home from './Component/Home.jsx';
import About from './Component/About.jsx';
import Skills from './Component/Skills.jsx';

function App() {
  return (
    <div className="app">
      <Header />
      
      <Home />
      <About />
      <Skills />
    </div>
  );
}

export default App;
