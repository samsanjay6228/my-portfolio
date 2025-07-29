// src/App.js

import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
      <header className="header">
        &lt;sanjay /&gt;
      </header>

      <div className="content">
        <h1>Hi There! 👋</h1>
        <h2>I'M <span className="highlight">sanjay</span></h2>
        <p className="roles">Data Engineer | Data Analyst | Developer</p>
        <a href="sanjay_resume.pdf.pdf" target="_blank" rel="noreferrer">
         <div className="resume-wrapper">
           <button className="resume-button">View Resume</button>
         </div>
        </a>
        <img
          src="photo.png.webp"
          alt="Illustration"
          className="hero-img"
        />
      </div>
    </div>
  );
}

export default App;
