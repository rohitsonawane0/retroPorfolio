import React, { useState } from "react";
import "./Projects.css";

interface Project {
  id: number;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  status: "completed" | "in-progress" | "planned";
  difficulty: "easy" | "medium" | "hard" | "expert";
  features: string[];
}

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Retro Game Hub",
      description:
        "A comprehensive gaming platform featuring classic arcade games with modern web technologies. Built with React, TypeScript, and Canvas API for pixel-perfect rendering.",
      shortDescription: "Classic arcade games with modern tech",
      image: "🎮",
      technologies: ["React", "TypeScript", "Canvas API", "WebGL"],
      githubUrl: "https://github.com/user/retro-game-hub",
      liveUrl: "https://retro-game-hub.vercel.app",
      status: "completed",
      difficulty: "hard",
      features: [
        "Multiple classic arcade games",
        "High score system with localStorage",
        "Responsive pixel-perfect design",
        "Sound effects and music",
        "Multiplayer support",
      ],
    },
    {
      id: 2,
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with advanced features including real-time inventory management, payment processing, and admin dashboard.",
      shortDescription: "Full-stack e-commerce solution",
      image: "🛒",
      technologies: ["Node.js", "React", "PostgreSQL", "Stripe API"],
      githubUrl: "https://github.com/user/ecommerce-platform",
      liveUrl: "https://ecommerce-demo.herokuapp.com",
      status: "completed",
      difficulty: "expert",
      features: [
        "User authentication & authorization",
        "Product catalog with search/filter",
        "Shopping cart & checkout process",
        "Payment integration with Stripe",
        "Admin dashboard for management",
      ],
    },
    {
      id: 3,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, team collaboration features, and project tracking capabilities.",
      shortDescription: "Collaborative task management",
      image: "📋",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
      githubUrl: "https://github.com/user/task-manager",
      status: "in-progress",
      difficulty: "medium",
      features: [
        "Real-time collaboration",
        "Drag & drop interface",
        "Team management",
        "Progress tracking",
        "Notification system",
      ],
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description:
        "Interactive weather dashboard with location-based forecasts, historical data visualization, and severe weather alerts.",
      shortDescription: "Interactive weather dashboard",
      image: "🌤️",
      technologies: ["React", "D3.js", "OpenWeather API", "Chart.js"],
      githubUrl: "https://github.com/user/weather-dashboard",
      liveUrl: "https://weather-dash.netlify.app",
      status: "completed",
      difficulty: "medium",
      features: [
        "Location-based weather data",
        "Interactive charts and graphs",
        "7-day forecast",
        "Weather alerts",
        "Responsive design",
      ],
    },
    {
      id: 5,
      title: "Social Media Analytics",
      description:
        "Analytics platform for social media metrics with data visualization, trend analysis, and automated reporting features.",
      shortDescription: "Social media analytics platform",
      image: "📊",
      technologies: ["Python", "Django", "React", "PostgreSQL"],
      githubUrl: "https://github.com/user/social-analytics",
      status: "planned",
      difficulty: "expert",
      features: [
        "Multi-platform integration",
        "Real-time data processing",
        "Custom dashboard creation",
        "Automated report generation",
        "Trend analysis algorithms",
      ],
    },
    {
      id: 6,
      title: "Portfolio Website",
      description:
        "This very portfolio website built with React, TypeScript, and retro 8-bit styling. Features interactive animations and responsive design.",
      shortDescription: "Retro-styled portfolio website",
      image: "💻",
      technologies: ["React", "TypeScript", "CSS3", "Framer Motion"],
      githubUrl: "https://github.com/user/portfolio",
      liveUrl: "https://portfolio-demo.vercel.app",
      status: "completed",
      difficulty: "medium",
      features: [
        "Retro 8-bit pixel art design",
        "Interactive animations",
        "Responsive layout",
        "Smooth scrolling navigation",
        "Contact form integration",
      ],
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "#00ff00";
      case "medium":
        return "#ffff00";
      case "hard":
        return "#ff6600";
      case "expert":
        return "#ff0000";
      default:
        return "#00ff00";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "#00ff00";
      case "in-progress":
        return "#ffff00";
      case "planned":
        return "#ff6600";
      default:
        return "#00ff00";
    }
  };

  return (
    <div className="projects-container">
      <div className="projects-content">
        <div className="section-header">
          <h2 className="section-title">PROJECTS.EXE</h2>
          <p className="section-subtitle">Loading project portfolio...</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card retro-card ${
                hoveredProject === project.id ? "hovered" : ""
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => setSelectedProject(project)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-image">
                <div className="pixel-image">{project.image}</div>
                <div
                  className="project-status"
                  style={{ backgroundColor: getStatusColor(project.status) }}
                >
                  {project.status.toUpperCase()}
                </div>
              </div>

              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">
                  {project.shortDescription}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-meta">
                  <div
                    className="difficulty-badge"
                    style={{ color: getDifficultyColor(project.difficulty) }}
                  >
                    DIFFICULTY: {project.difficulty.toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="project-actions">
                <button className="retro-button primary">VIEW DETAILS</button>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div
            className="modal-overlay"
            onClick={() => setSelectedProject(null)}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>

              <div className="project-modal">
                <div className="modal-header">
                  <div className="modal-image">
                    <div className="pixel-image large">
                      {selectedProject.image}
                    </div>
                  </div>
                  <div className="modal-title-section">
                    <h2 className="modal-title">{selectedProject.title}</h2>
                    <div className="modal-badges">
                      <span
                        className="status-badge"
                        style={{
                          backgroundColor: getStatusColor(
                            selectedProject.status
                          ),
                        }}
                      >
                        {selectedProject.status.toUpperCase()}
                      </span>
                      <span
                        className="difficulty-badge"
                        style={{
                          color: getDifficultyColor(selectedProject.difficulty),
                        }}
                      >
                        {selectedProject.difficulty.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="modal-body">
                  <div className="modal-description">
                    <h3>DESCRIPTION</h3>
                    <p>{selectedProject.description}</p>
                  </div>

                  <div className="modal-features">
                    <h3>FEATURES</h3>
                    <ul>
                      {selectedProject.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-technologies">
                    <h3>TECHNOLOGIES</h3>
                    <div className="tech-grid">
                      {selectedProject.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag large">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-button secondary"
                  >
                    VIEW CODE
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="retro-button primary"
                    >
                      LIVE DEMO
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;

