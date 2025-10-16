import React, { useState, useEffect } from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  const [healthLevel, setHealthLevel] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Animate health bar on load
    const timer = setTimeout(() => {
      setHealthLevel(85); // 85% skill level
    }, 1000);

    // Start typing animation
    setIsTyping(true);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero-container">
      <div className="hero-content">
        <div className="avatar-container">
          <div className="pixel-avatar">
            <div className="avatar-face">
              <div className="eye left-eye"></div>
              <div className="eye right-eye"></div>
              <div className="mouth"></div>
            </div>
            <div className="avatar-body">
              <div className="pixel"></div>
              <div className="pixel"></div>
              <div className="pixel"></div>
              <div className="pixel"></div>
            </div>
          </div>
        </div>

        <div className="hero-text">
          <h1 className="hero-name glitch">
            <span className="typing-text">DEVELOPER.EXE</span>
          </h1>
          <p className="hero-tagline">
            {isTyping ? "INITIALIZING..." : "READY TO CODE"}
          </p>
          <p className="hero-description">
            Full-Stack Developer | Pixel Art Enthusiast | Code Warrior
          </p>
        </div>

        <div className="health-container">
          <div className="health-label">
            <span>SKILL LEVEL:</span>
            <span className="health-percentage">{healthLevel}%</span>
          </div>
          <div className="health-bar">
            <div
              className="health-fill"
              style={{ width: `${healthLevel}%` }}
            ></div>
          </div>
          <div className="health-stats">
            <div className="stat">
              <span className="stat-label">HP:</span>
              <span className="stat-value">100/100</span>
            </div>
            <div className="stat">
              <span className="stat-label">MP:</span>
              <span className="stat-value">85/100</span>
            </div>
            <div className="stat">
              <span className="stat-label">LVL:</span>
              <span className="stat-value">42</span>
            </div>
          </div>
        </div>

        <div className="hero-actions">
          <button className="retro-button primary">START ADVENTURE</button>
          <button className="retro-button secondary">VIEW CODE</button>
        </div>
      </div>

      <div className="hero-background">
        <div className="pixel-grid"></div>
        <div className="floating-pixels">
          <div className="pixel-float"></div>
          <div className="pixel-float"></div>
          <div className="pixel-float"></div>
          <div className="pixel-float"></div>
          <div className="pixel-float"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

