import React, { useState, useEffect } from "react";
import "./Achievements.css";

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  category: "certification" | "award" | "github" | "project" | "education";
  date: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  value?: number;
}

interface Stat {
  label: string;
  value: number;
  icon: string;
  color: string;
}

const Achievements: React.FC = () => {
  const [animatedStats, setAnimatedStats] = useState<Stat[]>([]);
  const [hoveredAchievement, setHoveredAchievement] = useState<number | null>(
    null
  );

  const achievements: Achievement[] = [
    {
      id: 1,
      title: "AWS Certified Developer",
      description:
        "Professional certification in cloud development and deployment",
      icon: "☁️",
      category: "certification",
      date: "2023",
      rarity: "epic",
      value: 95,
    },
    {
      id: 2,
      title: "GitHub Star Collector",
      description: "Repository with 1000+ stars on GitHub",
      icon: "⭐",
      category: "github",
      date: "2023",
      rarity: "legendary",
      value: 1250,
    },
    {
      id: 3,
      title: "Hackathon Winner",
      description: "First place in regional coding competition",
      icon: "🏆",
      category: "award",
      date: "2022",
      rarity: "epic",
    },
    {
      id: 4,
      title: "Open Source Contributor",
      description: "Active contributor to major open source projects",
      icon: "🤝",
      category: "github",
      date: "2023",
      rarity: "rare",
      value: 50,
    },
    {
      id: 5,
      title: "React Expert",
      description: "Advanced React development certification",
      icon: "⚛️",
      category: "certification",
      date: "2022",
      rarity: "rare",
      value: 90,
    },
    {
      id: 6,
      title: "Code Review Master",
      description: "1000+ code reviews completed",
      icon: "👀",
      category: "github",
      date: "2023",
      rarity: "epic",
      value: 1000,
    },
    {
      id: 7,
      title: "Tech Conference Speaker",
      description: "Presented at major tech conferences",
      icon: "🎤",
      category: "award",
      date: "2023",
      rarity: "legendary",
    },
    {
      id: 8,
      title: "Mentor of the Year",
      description: "Recognized for mentoring junior developers",
      icon: "👨‍🏫",
      category: "award",
      date: "2022",
      rarity: "rare",
    },
  ];

  const stats: Stat[] = [
    {
      label: "GitHub Stars",
      value: 2500,
      icon: "⭐",
      color: "#ffd700",
    },
    {
      label: "Projects Completed",
      value: 45,
      icon: "💻",
      color: "#00ff00",
    },
    {
      label: "Certifications",
      value: 8,
      icon: "🏅",
      color: "#ff6600",
    },
    {
      label: "Years Experience",
      value: 5,
      icon: "⏰",
      color: "#00ccff",
    },
    {
      label: "Code Commits",
      value: 2500,
      icon: "📝",
      color: "#ff00ff",
    },
    {
      label: "Technologies",
      value: 15,
      icon: "🔧",
      color: "#ffff00",
    },
  ];

  useEffect(() => {
    // Animate stats on component mount
    const timer = setTimeout(() => {
      setAnimatedStats(stats);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "#cccccc";
      case "rare":
        return "#00ff00";
      case "epic":
        return "#9966ff";
      case "legendary":
        return "#ff6600";
      default:
        return "#cccccc";
    }
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "0 0 5px rgba(204, 204, 204, 0.3)";
      case "rare":
        return "0 0 10px rgba(0, 255, 0, 0.5)";
      case "epic":
        return "0 0 15px rgba(153, 102, 255, 0.6)";
      case "legendary":
        return "0 0 20px rgba(255, 102, 0, 0.8)";
      default:
        return "0 0 5px rgba(204, 204, 204, 0.3)";
    }
  };

  return (
    <div className="achievements-container">
      <div className="achievements-content">
        <div className="section-header">
          <h2 className="section-title">ACHIEVEMENTS.EXE</h2>
          <p className="section-subtitle">Loading accomplishments...</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="stat-card retro-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <div className="stat-value" style={{ color: stat.color }}>
                  {animatedStats.find((s) => s.label === stat.label)?.value ||
                    0}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className={`achievement-card retro-card ${achievement.rarity}`}
              onMouseEnter={() => setHoveredAchievement(achievement.id)}
              onMouseLeave={() => setHoveredAchievement(null)}
              style={{
                animationDelay: `${index * 0.1}s`,
                borderColor: getRarityColor(achievement.rarity),
                boxShadow: getRarityGlow(achievement.rarity),
              }}
            >
              <div className="achievement-header">
                <div className="achievement-icon">{achievement.icon}</div>
                <div className="achievement-rarity">
                  {achievement.rarity.toUpperCase()}
                </div>
              </div>

              <div className="achievement-content">
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">
                  {achievement.description}
                </p>
                <div className="achievement-meta">
                  <span className="achievement-date">{achievement.date}</span>
                  <span className="achievement-category">
                    {achievement.category.toUpperCase()}
                  </span>
                </div>
                {achievement.value && (
                  <div className="achievement-value">
                    <span className="value-label">VALUE:</span>
                    <span className="value-number">{achievement.value}</span>
                  </div>
                )}
              </div>

              {hoveredAchievement === achievement.id && (
                <div className="achievement-tooltip">
                  <div className="tooltip-content">
                    <p className="tooltip-title">{achievement.title}</p>
                    <p className="tooltip-description">
                      {achievement.description}
                    </p>
                    <div className="tooltip-meta">
                      <span>Rarity: {achievement.rarity}</span>
                      <span>Date: {achievement.date}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="achievements-summary">
          <div className="summary-card retro-card">
            <h3 className="summary-title">ACHIEVEMENT SUMMARY</h3>
            <div className="summary-content">
              <div className="rarity-breakdown">
                <div className="rarity-stat legendary">
                  <span className="rarity-count">
                    {
                      achievements.filter((a) => a.rarity === "legendary")
                        .length
                    }
                  </span>
                  <span className="rarity-label">LEGENDARY</span>
                </div>
                <div className="rarity-stat epic">
                  <span className="rarity-count">
                    {achievements.filter((a) => a.rarity === "epic").length}
                  </span>
                  <span className="rarity-label">EPIC</span>
                </div>
                <div className="rarity-stat rare">
                  <span className="rarity-count">
                    {achievements.filter((a) => a.rarity === "rare").length}
                  </span>
                  <span className="rarity-label">RARE</span>
                </div>
                <div className="rarity-stat common">
                  <span className="rarity-count">
                    {achievements.filter((a) => a.rarity === "common").length}
                  </span>
                  <span className="rarity-label">COMMON</span>
                </div>
              </div>
              <div className="total-achievements">
                <span className="total-number">{achievements.length}</span>
                <span className="total-label">TOTAL ACHIEVEMENTS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;

