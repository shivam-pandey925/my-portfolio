import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* Background Effects */}
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <span>&lt;</span> Portfolio <span>/&gt;</span>
        </a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </nav>

 

      {/* Hero Section */}
      <main className="hero" id="home">

        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="hello-text">HELLO, I'M</p>

          <h1>
            Shivam <span className="gradient-text">Kumar Pandey</span>
          </h1>

          <h2>
            I'm an <span className="typing-text">Aspiring Software Developer</span>
          </h2>

          <p className="hero-description">
            I am an Aspiring Software Developer,
            passionate about building modern web applications
            and creating meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/shivam-pandey925" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/shivam-kumar-pandey-5249602b5/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>

        </div>

       
        {/* 3D Planet */}
       <div className="hero-visual">

  <div className="showcase-glow"></div>
  <div className="showcase-ring ring-one"></div>
  <div className="showcase-ring ring-two"></div>
  <div className="showcase-ring ring-three"></div>

  <div className="showcase-card">

    <div className="showcase-top">
      <span><i></i> PROFILE ONLINE</span>
      <span>01 / 01</span>
    </div>

    <div className="showcase-avatar">
      <div className="avatar-inner">SKP</div>
    </div>

    <div className="showcase-name">
      <h2>Shivam Kumar Pandey</h2>
      <p>Aspiring Software Developer</p>
    </div>

    <div className="showcase-divider"></div>

    <div className="showcase-info">
      <div>
        <small>BRANCH</small>
        <strong>CSE - DATA SCIENCE</strong>
      </div>
      <div>
        <small>LOCATION</small>
        <strong>INDIA ✦</strong>
      </div>
    </div>

    <div className="showcase-bottom">
      <span>✦ CREATIVE MINDSET</span>
      <span>DEVELOPER ✦</span>
    </div>

  </div>

  <div className="tech-badge badge-react">
    <span>⚛</span> React
  </div>

  <div className="tech-badge badge-js">
    <span>JS</span> JavaScript
  </div>

  <div className="tech-badge badge-cpp">
    <span>C++</span> C++
  </div>

</div>
      </main>



        
{/* ABOUT SECTION - NEW DESIGN */}

<section className="about-v2" id="about">

  <div className="about-v2-heading">
    <span>GET TO KNOW ME</span>
    <h2>More About <strong>Me.</strong></h2>
    <p>A little introduction about who I am and what I love to build.</p>
  </div>

  <div className="about-v2-layout">

    {/* LEFT CONTENT */}

    <div className="about-v2-content">

      <span className="about-v2-label">HELLO THERE! 👋</span>

      <h3>
        I'm Shivam Kumar Pandey,
        <span> an Aspiring Software Developer.</span>
      </h3>

      <p>
        I am a Computer Science and Engineering student
        specializing in Data Science. I am passionate about
        software development, problem-solving and building
        modern web applications.
      </p>

      <p>
        I enjoy exploring new technologies, improving my
        programming skills and turning creative ideas into
        practical digital solutions.
      </p>

      <p>
        My goal is to become a skilled software developer
        and contribute to meaningful real-world projects.
      </p>

      <a href="#contact" className="about-v2-button">
        Let's Connect <span>↗</span>
      </a>

      <div className="about-v2-details">

        <div>
          <span>🎓</span>
          <section>
            <small>EDUCATION</small>
            <strong>B.Tech</strong>
          </section>
        </div>

        <div>
          <span>💻</span>
          <section>
            <small>BRANCH</small>
            <strong>CSE - Data Science</strong>
          </section>
        </div>

      </div>

    </div>

    {/* RIGHT PROFILE PANEL */}

    <div className="about-v2-visual">

      <div className="about-v2-orb"></div>

      <div className="about-v2-circle circle-a"></div>
      <div className="about-v2-circle circle-b"></div>

      <div className="about-v2-profile">

        <div className="about-v2-profile-top">
          <span><i></i> AVAILABLE FOR OPPORTUNITIES</span>
          <span>SKP / 01</span>
        </div>

       <div className="about-v2-avatar">
  <img
    src="/profile.webp.png"
    alt="Shivam Kumar Pandey"
  />
</div>

        <h3>Shivam Kumar Pandey</h3>
        <p>Aspiring Software Developer</p>

        <div className="about-v2-line"></div>

        <div className="about-v2-tech">
          <span>React</span>
          <span>JavaScript</span>
          <span>Python</span>
          <span>C++</span>
        </div>

        <div className="about-v2-profile-bottom">
          <span>CREATIVE MINDSET</span>
          <span>INDIA ✦</span>
        </div>

      </div>

      <div className="about-v2-floating float-a">
        <span>⚛</span> React Developer
      </div>

      <div className="about-v2-floating float-b">
        <span>✦</span> Always Learning
      </div>

    </div>

  </div>

  {/* PERSONAL HIGHLIGHTS */}

  <div className="about-v2-highlights">

    <div className="about-v2-card">
      <span>01</span>
      <div className="about-v2-card-icon">🎯</div>
      <h4>Career Goal</h4>
      <p>Become a skilled Software Developer.</p>
    </div>

    <div className="about-v2-card">
      <span>02</span>
      <div className="about-v2-card-icon">📊</div>
      <h4>Specialization</h4>
      <p>Computer Science & Data Science.</p>
    </div>

    <div className="about-v2-card">
      <span>03</span>
      <div className="about-v2-card-icon">🚀</div>
      <h4>My Interests</h4>
      <p>Development, technology and problem-solving.</p>
    </div>

    <div className="about-v2-card">
      <span>04</span>
      <div className="about-v2-card-icon">💡</div>
      <h4>My Mindset</h4>
      <p>Learning, creating and improving every day.</p>
    </div>

  </div>

</section>
    

      {/* Skills Section */}
      <section className="skills-section" id="skills">

        <div className="section-heading">
          <span className="section-tag">MY TECHNICAL EXPERTISE</span>
          <h2>My <span>Skills</span></h2>
          <p>Technologies and tools I work with and continue to explore.</p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>💻</span>
              <h3>Programming Languages</h3>
            </div>
            <div className="skill-list">
              <span>C++</span>
              <span>Python</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>🎨</span>
              <h3>Frontend Development</h3>
            </div>
            <div className="skill-list">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>⚙️</span>
              <h3>Backend Development</h3>
            </div>
            <div className="skill-list">
              <span>Node.js</span>
              <span>Express.js</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>🗄️</span>
              <h3>Database</h3>
            </div>
            <div className="skill-list">
              <span>MySQL</span>
              <span>MongoDB</span>
              <span>SQL</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>🛠️</span>
              <h3>Tools & Technologies</h3>
            </div>
            <div className="skill-list">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
            </div>
          </div>

        </div>

      </section>



{/* Projects Section */}
<section className="projects-section" id="projects">

  <div className="section-heading">
    <span className="section-tag">WHAT I'M BUILDING</span>
    <h2>Featured <span>Projects</span></h2>
    <p>Turning innovative ideas into powerful digital solutions.</p>
  </div>

  <div className="projects-grid">

    {/* Project 1 */}
    <div className="project-card">
      <div className="project-top">
        <div className="project-icon">🤖</div>
        <span className="project-number">01 / 03</span>
      </div>

      <span className="project-category">ARTIFICIAL INTELLIGENCE</span>

      <h3>AI Resume Analyzer</h3>

      <p>
        An intelligent resume analysis platform that checks ATS
        compatibility, identifies skill gaps and helps candidates
        discover better career opportunities.
      </p>

      <div className="project-tech">
        <span>React</span>
        <span>Node.js</span>
        <span>Python</span>
        <span>MongoDB</span>
      </div>

      <div className="project-footer">
        <span>Full Stack Development</span>
        <span className="project-arrow">↗</span>
      </div>
    </div>

    {/* Project 2 */}
    <div className="project-card">
      <div className="project-top">
        <div className="project-icon">📚</div>
        <span className="project-number">02 / 03</span>
      </div>

      <span className="project-category">WEB APPLICATION</span>

      <h3>Learning Management System</h3>

      <p>
        A modern online learning platform where students can
        explore courses, attend lectures, attempt quizzes
        and monitor their learning progress.
      </p>

      <div className="project-tech">
        <span>React</span>
        <span>Node.js</span>
        <span>Express.js</span>
        <span>MongoDB</span>
      </div>

      <div className="project-footer">
        <span>Full Stack Development</span>
        <span className="project-arrow">↗</span>
      </div>
    </div>

    {/* Project 3 */}
    <div className="project-card">
      <div className="project-top">
        <div className="project-icon">🚀</div>
        <span className="project-number">03 / 03</span>
      </div>

      <span className="project-category">AI & PLACEMENT</span>

      <h3>AI Campus Placement Portal</h3>

      <p>
        A smart placement management platform connecting
        students and recruiters through job listings,
        resume matching and eligibility analysis.
      </p>

      <div className="project-tech">
        <span>React</span>
        <span>Node.js</span>
        <span>MongoDB</span>
        <span>AI APIs</span>
      </div>

      <div className="project-footer">
        <span>Full Stack Development</span>
        <span className="project-arrow">↗</span>
      </div>
    </div>

  </div>
</section>


{/* Contact Section */}
<section id="contact" className="contact-section">

  <div className="contact-container">

    <div className="contact-heading">
      <span className="section-tag">GET IN TOUCH</span>

      <h2>
        Let's Build Something
        <span> Amazing Together.</span>
      </h2>

      <p>
        Have an idea, project or opportunity?
        I'd love to hear from you. Let's connect!
      </p>
    </div>

    <div className="contact-main">

      <div className="contact-message">
        <span className="contact-small-tag">LET'S TALK</span>

        <h3>
          Have a project<br />
          in <span>mind?</span>
        </h3>

        <p>
          I'm always open to discussing new projects,
          creative ideas and opportunities to be part
          of your vision.
        </p>

        <a
          href="mailto:shivamkumarpandey925@gmail.com"
          className="contact-main-button"
        >
          Email Me <span>↗</span>
        </a>
      </div>

      <div className="contact-options">

        <a
          href="mailto:shivamkumarpandey925@gmail.com"
          className="contact-option"
        >
          <div className="contact-option-icon">✉</div>
          <div>
            <small>DROP AN EMAIL</small>
            <h4>Email Me</h4>
            <p>Let's discuss your ideas</p>
          </div>
          <span className="contact-arrow">↗</span>
        </a>

        <a
          href="https://wa.me/916205933688"
          target="_blank"
          rel="noreferrer"
          className="contact-option"
        >
          <div className="contact-option-icon">☏</div>
          <div>
            <small>QUICK CHAT</small>
            <h4>WhatsApp</h4>
            <p>Let's have a conversation</p>
          </div>
          <span className="contact-arrow">↗</span>
        </a>

        <a
          href="https://www.linkedin.com/in/shivam-kumar-pandey-5249602b5/"
          target="_blank"
          rel="noreferrer"
          className="contact-option"
        >
          <div className="contact-option-icon">in</div>
          <div>
            <small>PROFESSIONAL NETWORK</small>
            <h4>LinkedIn</h4>
            <p>Let's connect professionally</p>
          </div>
          <span className="contact-arrow">↗</span>
        </a>

      </div>

    </div>

   
<div className="contact-footer">

  <div className="contact-socials">

    <a
      href="https://www.instagram.com/innocent_brahman.02/"
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram"
      className="social-logo instagram"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="18" cy="6" r="1" fill="currentColor"/>
      </svg>
    </a>

    <a
      href="https://github.com/shivam-pandey925"
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub"
      className="social-logo github"
    >
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.02c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.08 3.03 2.56.1-.72.39-1.22.71-1.5-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z"/>
      </svg>
    </a>

    <a
      href="https://www.linkedin.com/in/shivam-kumar-pandey-5249602b5/"
      target="_blank"
      rel="noreferrer"
      aria-label="LinkedIn"
      className="social-logo linkedin"
    >
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.97v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.2V9h2.85v1.29h.04c.4-.75 1.37-1.54 2.82-1.54 3.02 0 3.58 1.99 3.58 4.58v5.12Z"/>
      </svg>
    </a>

  </div>

  <p>© 2026 Shivam Kumar Pandey. All Rights Reserved.</p>

</div>


  </div>

</section>


      {/* Bottom Scroll Indicator */}
      <div className="scroll-indicator">
        <span></span>
        SCROLL TO EXPLORE
      </div>

    </div>
  );
}

export default App;
