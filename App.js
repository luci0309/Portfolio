import React from 'react';
import { Mail, Github, Linkedin, MapPin } from 'lucide-react';
import './App.css';

const Portfolio = () => {
  const personalInfo = {
    name: "Abhishek Srivastava",
    title: "Full Stack Developer", 
    location: "Ayodhya",
    email: "luci975266@gmial.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername"
  };

  const skills = [
    "JavaScript",
    "React.js", 
    "Node.js",
    "Python",
    "HTML/CSS",
    "Git",
    "MongoDB",
    "Express.js",
    "TypeScript",
    "Tailwind CSS"
  ];

  const projects = [
    {
      title: "Project One",
      description: "A web application built with React and Node.js that helps users manage their daily tasks efficiently.",
      technologies: ["React", "Node.js", "MongoDB"]
    },
    {
      title: "Project Two",
      description: "An e-commerce platform with user authentication, shopping cart, and payment integration.", 
      technologies: ["JavaScript", "Express", "CSS"]
    },
    {
      title: "Project Three",
      description: "A mobile-responsive portfolio website showcasing modern design principles and smooth animations.",
      technologies: ["React", "Tailwind", "Framer Motion"]
    }
  ];

  return (
    <div className="portfolio">
      {/* Header */}
      <header className="header">
        <nav className="nav">
          <h1 className="logo">Portfolio</h1>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="about" className="hero">
        <div className="hero-content">
          <h2 className="hero-name">{personalInfo.name}</h2>
          <p className="hero-title">{personalInfo.title}</p>
          <div className="hero-location">
            <MapPin size={20} />
            <span>{personalInfo.location}</span>
          </div>
          <p className="hero-description">
            Passionate developer who loves creating amazing digital experiences. 
            I enjoy turning complex problems into simple, beautiful solutions that 
            make a difference in people's lives.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="container">
          <h3 className="section-title">Skills & Technologies</h3>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <h3 className="section-title">Featured Projects</h3>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h4 className="project-title">{project.title}</h4>
                <p className="project-description">{project.description}</p>
                <div className="tech-tags">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h3 className="section-title">Get In Touch</h3>
          <p className="contact-description">
            I'm always interested in new opportunities and exciting projects. 
            Let's connect and build something amazing together!
          </p>
          <div className="contact-links">
            <a href={`mailto:${personalInfo.email}`} className="contact-link">
              <Mail size={20} />
              <span>Email</span>
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-link">
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 {personalInfo.name}. Built with React.</p>
      </footer>
    </div>
  );
};

export default Portfolio;