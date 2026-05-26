import React from 'react'
import '../styles/Portfolio.css'

function Portfolio({ children }) {
  return (
    <div className="portfolio-container">
      <header className="portfolio-header">
        <div className="header-content">
          <h1 className="portfolio-title">My Portfolio</h1>
          <p className="portfolio-subtitle">React Developer | Full-Stack Engineer</p>
        </div>
      </header>

      <nav className="portfolio-nav">
        <div className="nav-content">
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </nav>

      <main className="portfolio-main">
        <section id="projects" className="portfolio-section">
          <h2 className="section-title">Featured Project</h2>
          <div className="project-container">
            {children}
          </div>
        </section>

        <section id="about" className="portfolio-section about-section">
          <h2 className="section-title">About This Project</h2>
          <div className="about-content">
            <p>
              <strong>Discount Eligibility Checker</strong> is a modern React application that demonstrates core web development skills including component-based architecture, state management, form handling, and responsive design.
            </p>
            <div className="tech-stack">
              <h3>Tech Stack:</h3>
              <ul>
                <li>React 18</li>
                <li>Vite</li>
                <li>CSS3 with Flexbox & Grid</li>
                <li>JavaScript ES6+</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="portfolio-section contact-section">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <p>Feel free to reach out for collaboration or inquiries!</p>
            <div className="contact-links">
              <a href="https://github.com" className="contact-link">GitHub</a>
              <a href="https://linkedin.com" className="contact-link">LinkedIn</a>
              <a href="mailto:contact@example.com" className="contact-link">Email</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <p>&copy; 2026 My Portfolio. Built with React & Vite.</p>
      </footer>
    </div>
  )
}

export default Portfolio
