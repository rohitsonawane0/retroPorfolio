import React, { useState } from "react";
import "./Contact.css";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Here you would typically send the data to your backend
      console.log("Form submitted:", formData);

      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: "📧",
      label: "EMAIL",
      value: "developer@example.com",
      action: "mailto:developer@example.com",
    },
    {
      icon: "📱",
      label: "PHONE",
      value: "+1 (555) 123-4567",
      action: "tel:+15551234567",
    },
    {
      icon: "📍",
      label: "LOCATION",
      value: "San Francisco, CA",
      action: null,
    },
    {
      icon: "💼",
      label: "LINKEDIN",
      value: "linkedin.com/in/developer",
      action: "https://linkedin.com/in/developer",
    },
    {
      icon: "🐙",
      label: "GITHUB",
      value: "github.com/developer",
      action: "https://github.com/developer",
    },
    {
      icon: "🐦",
      label: "TWITTER",
      value: "@devcoder",
      action: "https://twitter.com/devcoder",
    },
  ];

  return (
    <div className="contact-container">
      <div className="contact-content">
        <div className="section-header">
          <h2 className="section-title">CONTACT.EXE</h2>
          <p className="section-subtitle">
            Initiating communication protocol...
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card retro-card">
              <h3 className="info-title">GET IN TOUCH</h3>
              <p className="info-description">
                Ready to start your next project? Let's connect and create
                something amazing together!
              </p>

              <div className="contact-methods">
                {contactInfo.map((info, index) => (
                  <div
                    key={info.label}
                    className="contact-method"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="method-icon">{info.icon}</div>
                    <div className="method-content">
                      <div className="method-label">{info.label}</div>
                      {info.action ? (
                        <a
                          href={info.action}
                          className="method-value link"
                          target={
                            info.action.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            info.action.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="method-value">{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-stats">
                <div className="stat">
                  <span className="stat-number">24h</span>
                  <span className="stat-label">RESPONSE TIME</span>
                </div>
                <div className="stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">PROJECT SUCCESS</span>
                </div>
                <div className="stat">
                  <span className="stat-number">5★</span>
                  <span className="stat-label">CLIENT RATING</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <div className="form-card retro-card">
              <h3 className="form-title">SEND MESSAGE</h3>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    NAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className={`form-input ${
                      focusedField === "name" ? "focused" : ""
                    }`}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className={`form-input ${
                      focusedField === "email" ? "focused" : ""
                    }`}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField("subject")}
                    onBlur={() => setFocusedField(null)}
                    className={`form-input ${
                      focusedField === "subject" ? "focused" : ""
                    }`}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    MESSAGE
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className={`form-textarea ${
                      focusedField === "message" ? "focused" : ""
                    }`}
                    rows={5}
                    required
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className={`retro-button primary ${
                      isSubmitting ? "submitting" : ""
                    }`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                  </button>

                  {submitStatus === "success" && (
                    <div className="submit-status success">
                      ✓ MESSAGE SENT SUCCESSFULLY!
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="submit-status error">
                      ✗ ERROR SENDING MESSAGE
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="contact-footer">
          <div className="footer-card retro-card">
            <h3 className="footer-title">READY TO CODE?</h3>
            <p className="footer-description">
              Let's turn your ideas into pixel-perfect reality. Every great
              project starts with a single message.
            </p>
            <div className="footer-actions">
              <a href="#projects" className="retro-button secondary">
                VIEW PROJECTS
              </a>
              <a href="#skills" className="retro-button primary">
                CHECK SKILLS
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

