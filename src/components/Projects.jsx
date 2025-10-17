import React from 'react'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Influencer-Sponsor Platform",
      description: "Full-stack web application connecting influencers and brands for sponsored collaborations with real-time chat, campaign management, and admin controls.",
      technologies: ["React.js", "Python Flask", "PostgreSQL", "Socket.IO", "JWT"],
      deployedLink: "https://inspap.vercel.app/"
    },
    {
      id: 2,
      title: "Japan Haul Admin",
      description: "Modern e-commerce platform for Japanese anime merchandise with admin dashboard, automated product scraping, Stripe payments, and multi-language support.",
      technologies: ["Next.js 15", "TypeScript", "TailwindCSS", "Firebase", "Stripe"],
      deployedLink: "https://ec-animetourism--ec-animetourism-b5c25.asia-east1.hosted.app/"
    },
    {
      id: 3,
      title: "Device Management Web App",
      description: "Full-stack application with Auth0 authentication, N-device concurrent login control, real-time WebSocket notifications, and comprehensive device management.",
      technologies: ["Next.js 14", "FastAPI", "TypeScript", "TailwindCSS", "SQLite", "Auth0"],
      deployedLink: "https://devicemanagement.netlify.app/"
    },
    {
      id: 4,
      title: "Crypto Payment Gateway",
      description: "TRON-USDT based cryptocurrency payment gateway with automated wallet management, real-time payment detection, QR code generation, and comprehensive admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Express.js", "TronWeb", "TailwindCSS"],
      deployedLink: "https://neuroyield.netlify.app/"
    },
    {
      id: 5,
      title: "Professional Gaming Platform",
      description: "Advanced multiplayer gaming platform featuring 9 interactive games, real-time gameplay, provably fair systems, and casino-grade animations with modern React architecture.",
      technologies: ["React 18", "Node.js", "Socket.io", "Framer Motion", "TailwindCSS"],
      deployedLink: "https://gamblingapp.netlify.app/"
    },
    {
      id: 6,
      title: "Shipsphere Logistics",
      description: "Professional logistics company website with comprehensive service showcase, responsive design, and modern React architecture for B2B/B2C transportation solutions.",
      technologies: ["React", "JavaScript", "CSS3", "Responsive Design"],
      deployedLink: "https://shipsphere.in/"
    },
    {
      id: 7,
      title: "MicroID Biometrics",
      description: "Professional corporate website for biometric security solutions company featuring product showcase, company information, and responsive React architecture.",
      technologies: ["React", "JavaScript", "CSS3", "Responsive Design"],
      deployedLink: "https://new2.microidbiometrics.com/"
    }
  ]

  return (
    <div className="projects-grid">
      {projects.map(project => (
        <div key={project.id} className="project-card">
          <div className="project-header">
            <h3 className="project-title">{project.title}</h3>
          </div>
          <div className="project-body">
            <p className="project-description">{project.description}</p>
            <div className="project-technologies">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
          <div className="project-footer">
            <a href={project.deployedLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              View Live Demo
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Projects
