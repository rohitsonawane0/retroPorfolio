import React, { useState } from "react";
import "./About.css";

const About: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="about-container">
      <div className="about-content">
        <div className="section-header">
          <h2 className="section-title">ABOUT.EXE</h2>
          <p className="section-subtitle">Loading personal data...</p>
        </div>

        <div className="about-preview">
          <div className="preview-card retro-card">
            <div className="preview-avatar">
              <div className="pixel-avatar-large">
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

            <div className="preview-info">
              <h3 className="preview-name">DEVELOPER.EXE</h3>
              <p className="preview-tagline">Full-Stack Code Warrior</p>
              <div className="preview-stats">
                <div className="stat">
                  <span className="stat-label">LEVEL:</span>
                  <span className="stat-value">42</span>
                </div>
                <div className="stat">
                  <span className="stat-label">XP:</span>
                  <span className="stat-value">85,420</span>
                </div>
                <div className="stat">
                  <span className="stat-label">CLASS:</span>
                  <span className="stat-value">WIZARD</span>
                </div>
              </div>
            </div>

            <div className="preview-actions">
              <button className="retro-button primary" onClick={openModal}>
                VIEW FULL PROFILE
              </button>
            </div>
          </div>

          <div className="about-features">
            <div className="feature-item">
              <div className="feature-icon">💻</div>
              <div className="feature-text">
                <h4>Code Mastery</h4>
                <p>5+ years of development experience</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎮</div>
              <div className="feature-text">
                <h4>Gaming Enthusiast</h4>
                <p>Retro games and pixel art lover</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🚀</div>
              <div className="feature-text">
                <h4>Innovation Focus</h4>
                <p>Always learning new technologies</p>
              </div>
            </div>
          </div>
        </div>

        {isModalOpen && (
          <div className="modal-overlay" onClick={closeModal}>
            <div
              className="modal-content about-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeModal}>
                ×
              </button>

              <div className="about-modal-content">
                <div className="modal-header">
                  <div className="modal-avatar">
                    <div className="pixel-avatar-large">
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
                  <div className="modal-title-section">
                    <h2 className="modal-title">DEVELOPER.EXE</h2>
                    <p className="modal-subtitle">Full-Stack Code Warrior</p>
                    <div className="modal-badges">
                      <span className="badge">LEVEL 42</span>
                      <span className="badge">WIZARD CLASS</span>
                      <span className="badge">5+ YEARS XP</span>
                    </div>
                  </div>
                </div>

                <div className="modal-body">
                  <div className="bio-section">
                    <h3>BIOGRAPHY</h3>
                    <div className="bio-content">
                      <p>
                        Greetings, fellow code warriors! I'm a passionate
                        full-stack developer with a love for retro aesthetics
                        and modern technology. My journey began in the digital
                        realm 5+ years ago, and I've been crafting pixel-perfect
                        experiences ever since.
                      </p>
                      <p>
                        When I'm not debugging code or exploring new frameworks,
                        you'll find me playing classic arcade games, creating
                        pixel art, or diving into the latest tech trends. I
                        believe in the power of clean code, creative
                        problem-solving, and never stopping the learning
                        process.
                      </p>
                      <p>
                        My mission is to bridge the gap between nostalgic 8-bit
                        charm and cutting-edge web technologies, creating
                        applications that are both functional and fun to use.
                      </p>
                    </div>
                  </div>

                  <div className="skills-section">
                    <h3>SPECIAL ABILITIES</h3>
                    <div className="abilities-grid">
                      <div className="ability">
                        <span className="ability-icon">⚡</span>
                        <span className="ability-name">JavaScript Mastery</span>
                        <div className="ability-bar">
                          <div
                            className="ability-fill"
                            style={{ width: "95%" }}
                          ></div>
                        </div>
                      </div>
                      <div className="ability">
                        <span className="ability-icon">⚛️</span>
                        <span className="ability-name">React Wizardry</span>
                        <div className="ability-bar">
                          <div
                            className="ability-fill"
                            style={{ width: "90%" }}
                          ></div>
                        </div>
                      </div>
                      <div className="ability">
                        <span className="ability-icon">🟢</span>
                        <span className="ability-name">Node.js Power</span>
                        <div className="ability-bar">
                          <div
                            className="ability-fill"
                            style={{ width: "85%" }}
                          ></div>
                        </div>
                      </div>
                      <div className="ability">
                        <span className="ability-icon">🎨</span>
                        <span className="ability-name">CSS Artistry</span>
                        <div className="ability-bar">
                          <div
                            className="ability-fill"
                            style={{ width: "92%" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="interests-section">
                    <h3>INTERESTS & HOBBIES</h3>
                    <div className="interests-grid">
                      <div className="interest-item">
                        <span className="interest-icon">🎮</span>
                        <span className="interest-text">Retro Gaming</span>
                      </div>
                      <div className="interest-item">
                        <span className="interest-icon">🎨</span>
                        <span className="interest-text">Pixel Art</span>
                      </div>
                      <div className="interest-item">
                        <span className="interest-icon">📚</span>
                        <span className="interest-text">Tech Learning</span>
                      </div>
                      <div className="interest-item">
                        <span className="interest-icon">☕</span>
                        <span className="interest-text">Coffee Brewing</span>
                      </div>
                      <div className="interest-item">
                        <span className="interest-icon">🎵</span>
                        <span className="interest-text">Chiptune Music</span>
                      </div>
                      <div className="interest-item">
                        <span className="interest-icon">🚀</span>
                        <span className="interest-text">Space Tech</span>
                      </div>
                    </div>
                  </div>

                  <div className="philosophy-section">
                    <h3>DEVELOPMENT PHILOSOPHY</h3>
                    <div className="philosophy-content">
                      <blockquote>
                        "Code is poetry written in logic. Every pixel matters,
                        every function tells a story, and every project is an
                        adventure waiting to unfold."
                      </blockquote>
                      <div className="philosophy-points">
                        <div className="point">
                          <span className="point-icon">✨</span>
                          <span className="point-text">
                            Clean, readable code is the foundation of great
                            software
                          </span>
                        </div>
                        <div className="point">
                          <span className="point-icon">🔄</span>
                          <span className="point-text">
                            Continuous learning and adaptation are essential
                          </span>
                        </div>
                        <div className="point">
                          <span className="point-icon">🎯</span>
                          <span className="point-text">
                            User experience should always be the top priority
                          </span>
                        </div>
                        <div className="point">
                          <span className="point-icon">🤝</span>
                          <span className="point-text">
                            Collaboration and knowledge sharing drive innovation
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    className="retro-button secondary"
                    onClick={closeModal}
                  >
                    CLOSE PROFILE
                  </button>
                  <a
                    href="#contact"
                    className="retro-button primary"
                    onClick={closeModal}
                  >
                    START CONVERSATION
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;

