import React from "react";
import "./Navigation.css";

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  onNavigate,
}) => {
  const sections = [
    { id: "hero", label: "HOME" },
    { id: "skills", label: "SKILLS" },
    { id: "projects", label: "PROJECTS" },
    { id: "achievements", label: "ACHIEVEMENTS" },
    { id: "about", label: "ABOUT" },
    { id: "contact", label: "CONTACT" },
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="pixel-text">PORTFOLIO.EXE</span>
        </div>
        <ul className="nav-menu">
          {sections.map((section) => (
            <li key={section.id} className="nav-item">
              <button
                className={`nav-link ${
                  activeSection === section.id ? "active" : ""
                }`}
                onClick={() => onNavigate(section.id)}
              >
                {section.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;

