import { useState } from 'react'
import './App.css'
import Projects from './components/Projects'

function App() {
  return (
    <div className="portfolio">
      {/* Header */}
      <header className="header">
        <nav className="nav">
          <div className="nav-brand">
            <h1>Priyansh</h1>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Hi, I'm <span className="highlight">Priyansh</span></h1>
          <p className="hero-subtitle">Full Stack Developer</p>
          <p className="hero-description">
            I create beautiful, responsive web applications and love turning ideas into reality through code.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">Here are some of the projects I've worked on recently</p>
          <Projects />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <p>
              I'm a passionate full stack developer with experience in React, Node.js, and modern web technologies.
              I love creating innovative solutions and bringing creative ideas to life through code.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <p>Let's work together! Feel free to reach out for collaborations or opportunities.</p>
            <div className="contact-links">
              <a href="mailto:priyanshvijay2002@gmail.com" className="contact-link">Email</a>
              <a href="https://www.linkedin.com/in/priyansh-vijay-765792292/" className="contact-link">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Priyansh. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
