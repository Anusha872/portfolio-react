// 

import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-section">

      {/* Section Title */}
      <div className="about-title">
        <h1>About Me</h1>
        <p>Get to know more about me, my skills, and my journey as a developer.</p>
      </div>

      {/* About Content */}
      <div className="about-sections">
        
        {/* Left: Image */}
        <div className="about-left">
          <img src="/Profile.jpg" alt="Profile" className="profile-image" />
        </div>

        {/* Right: Text */}
        <div className="about-right">

          {/* Paragraph */}
          <div className="about-para">
            <p>
              Hi! I’m <span className="highlight">Anusha Ojha</span>, a passionate 
              <strong> Frontend Developer</strong> with a love for creating 
              clean, user-friendly, and modern web applications.
            </p>
            <p>
              I enjoy working with the latest technologies to bring ideas to life 
              and make digital experiences more engaging. 
              <p></p>Apart from coding, I love exploring design trends, 
              and learning about backend technologies to become a full-stack developer.
            </p>
          </div>

          {/* Skills */}
          <div className="about-skills">
            <h2>My Skills</h2>
            <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"80%"}} /></div> 
            <div className="about-skill"><p>JavaScript</p><hr style={{width:"70%"}} /></div>
            <div className="about-skill"><p>React JS</p><hr style={{width:"65%"}} /></div>
            <div className="about-skill"><p>Python</p><hr style={{width:"60%"}} /></div>
            <div className="about-skill"><p>Git & GitHub</p><hr style={{width:"75%"}} /></div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>2+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <div className="about-achievement">
          <h1>10+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <div className="about-achievement">
          <h1>20+</h1>
          <p>CERTIFICATIONS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
