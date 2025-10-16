import React, { useState, useEffect } from "react";
import "./Skills.css";

interface Skill {
  name: string;
  level: number;
  color: string;
  description: string;
  icon: string;
}

const Skills: React.FC = () => {
  const [animatedSkills, setAnimatedSkills] = useState<Skill[]>([]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skills: Skill[] = [
    {
      name: "JavaScript",
      level: 95,
      color: "#f7df1e",
      description: "ES6+, Async/Await, Promises, Modules",
      icon: "⚡",
    },
    {
      name: "React",
      level: 90,
      color: "#61dafb",
      description: "Hooks, Context, Redux, Next.js",
      icon: "⚛️",
    },
    {
      name: "Node.js",
      level: 85,
      color: "#68a063",
      description: "Express, REST APIs, WebSockets",
      icon: "🟢",
    },
    {
      name: "TypeScript",
      level: 88,
      color: "#3178c6",
      description: "Type Safety, Interfaces, Generics",
      icon: "🔷",
    },
    {
      name: "SQL",
      level: 80,
      color: "#336791",
      description: "PostgreSQL, MySQL, Query Optimization",
      icon: "🗄️",
    },
    {
      name: "Python",
      level: 75,
      color: "#3776ab",
      description: "Django, Flask, Data Analysis",
      icon: "🐍",
    },
    {
      name: "CSS/SCSS",
      level: 92,
      color: "#1572b6",
      description: "Flexbox, Grid, Animations, Responsive",
      icon: "🎨",
    },
    {
      name: "Git",
      level: 85,
      color: "#f05032",
      description: "Version Control, CI/CD, GitHub Actions",
      icon: "📦",
    },
  ];

  useEffect(() => {
    // Animate skills on component mount
    const timer = setTimeout(() => {
      setAnimatedSkills(skills);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="skills-container">
      <div className="skills-content">
        <div className="section-header">
          <h2 className="section-title">SKILLS.EXE</h2>
          <p className="section-subtitle">Loading developer abilities...</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card retro-card"
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-header">
                <div className="skill-icon">{skill.icon}</div>
                <h3 className="skill-name">{skill.name}</h3>
              </div>

              <div className="skill-progress">
                <div className="progress-label">
                  <span>LEVEL</span>
                  <span className="progress-percentage">
                    {animatedSkills.find((s) => s.name === skill.name)?.level ||
                      0}
                    %
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        animatedSkills.find((s) => s.name === skill.name)
                          ?.level || 0
                      }%`,
                      backgroundColor: skill.color,
                    }}
                  ></div>
                </div>
              </div>

              {hoveredSkill === skill.name && (
                <div className="skill-tooltip">
                  <p className="tooltip-text">{skill.description}</p>
                </div>
              )}

              <div className="skill-stats">
                <div className="stat-bar">
                  <span className="stat-label">EXP:</span>
                  <div className="stat-progress">
                    <div
                      className="stat-fill"
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: skill.color,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <div className="summary-card retro-card">
            <h3 className="summary-title">TOTAL SKILL POINTS</h3>
            <div className="summary-stats">
              <div className="summary-stat">
                <span className="stat-number">
                  {skills.reduce((sum, skill) => sum + skill.level, 0)}
                </span>
                <span className="stat-label">TOTAL XP</span>
              </div>
              <div className="summary-stat">
                <span className="stat-number">{skills.length}</span>
                <span className="stat-label">SKILLS</span>
              </div>
              <div className="summary-stat">
                <span className="stat-number">
                  {Math.round(
                    skills.reduce((sum, skill) => sum + skill.level, 0) /
                      skills.length
                  )}
                  %
                </span>
                <span className="stat-label">AVERAGE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;

