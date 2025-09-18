import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <div className='hero'>
      <img src="/Profile.jpg" alt="Profile" />
      <h1><span>I'm Anusha Ojha</span> , a passionate Data Science and AI student</h1>
      <p>I am a passionate Data Science and AI student, eager to leverage the power of data to create innovative solutions. My journey is enhanced by a strong interest in web design and development, Python programming, and digital marketing.</p>
      <div className="hero-action">
    <button className="hero-connect">Connect With Me</button>
    <button className="hero-resume">My Resume</button>
    </div>
    </div>
    
    
  )
}

export default Hero
