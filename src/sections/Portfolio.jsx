
import { motion } from "framer-motion";

import {
  Mail,
  ArrowDown,
  ArrowUpRight,
  Download,
  Code2,
  GraduationCap,
  MapPin,
  Target,
  Globe,
  Database,
  Terminal,
  BrainCircuit,
  Layers,
  Send
} from "lucide-react";

import Projects from "./Projects";


// =====================================================
// SKILLS DATA
// =====================================================

const skillGroups = [
  {
    number: "01",
    title: "FRONTEND DEVELOPMENT",
    description: "Building responsive and interactive user interfaces.",
    icon: Globe,
    skills: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    number: "02",
    title: "PROGRAMMING",
    description: "Learning programming fundamentals and problem solving.",
    icon: Code2,
    skills: ["C++", "Python", "DSA"]
  },
  {
    number: "03",
    title: "DATABASE & BACKEND",
    description: "Exploring how applications store and manage data.",
    icon: Database,
    skills: ["SQL", "DBMS"]
  },
  {
    number: "04",
    title: "TOOLS & WORKFLOW",
    description: "Tools I use while learning and building projects.",
    icon: Terminal,
    skills: ["Git", "GitHub", "VS Code", "Vite"]
  }
];


// =====================================================
// MAIN PORTFOLIO COMPONENT
// =====================================================

function Portfolio({ onBack }) {

  return (
    <motion.main
      className="portfolio"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >

      {/* =================================================
          1. NAVIGATION
      ================================================= */}

      <nav className="portfolio-nav">

        <a href="#home" className="portfolio-logo">
          PRAMOD<span>.DEV</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">

          <button
            type="button"
            className="back-intro-button"
            onClick={onBack}
          >
            <ArrowDown size={15} />
            Back to Intro
          </button>

          <a href="#contact" className="nav-contact">
            Let's Talk
            <ArrowUpRight size={16} />
          </a>

        </div>

      </nav>


      {/* =================================================
          2. HERO SECTION
      ================================================= */}

      <section className="hero-section" id="home">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >

          <span className="hero-eyebrow">
            <span className="status-dot" />
            OPEN TO LEARNING & OPPORTUNITIES
          </span>

          <p className="hero-greeting">
            HELLO, I'M
          </p>

          <h1>
            PRAMOD
            <span>KUSHWAH.</span>
          </h1>

          <h2>
            Aspiring Full Stack Web Developer
          </h2>

          <p className="hero-description">
            I'm a Computer Science student passionate about
            technology, programming and building useful
            digital experiences. Currently learning,
            experimenting and turning ideas into projects.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="primary-button"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#about"
              className="secondary-button"
            >
              More About Me
              <ArrowDown size={18} />
            </a>

          </div>


          {/* SOCIAL LINKS */}

          <div className="hero-socials">

            <a
              href="https://github.com/Pramodkushwah"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Code2 size={20} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Globe size={20} />
            </a>

            <a
              href="mailto:pramodkushwah2912@gmail.com"
              aria-label="Email"
              title="Email"
            >
              <Mail size={20} />
            </a>

          </div>

        </motion.div>


        {/* HERO IMAGE */}

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9 }}
        >

          <div className="hero-avatar-frame">

            <div className="avatar-glow" />

            <img
              src="/images/pramod-avatar.webp"
              alt="Pramod Kushwah"
              className="hero-avatar"
            />

          </div>

          <div className="hero-floating-card">
            <span>BUILDING DIGITAL</span>
            <strong>EXPERIENCES.</strong>
          </div>

        </motion.div>

      </section>


      {/* SCROLL INDICATOR */}

      <a href="#about" className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>


      {/* =================================================
          3. ABOUT SECTION
      ================================================= */}

      <section className="about-section" id="about">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="section-eyebrow">
            GET TO KNOW ME
          </span>

          <h2>
            A LITTLE ABOUT
            <span> MYSELF.</span>
          </h2>

          <p>
            The person behind the code, the ideas and the journey.
          </p>

        </motion.div>


        <div className="about-grid">

          {/* ABOUT DESCRIPTION */}

          <motion.div
            className="about-main-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span className="about-card-label">
              WHO I AM
            </span>

            <h3>
              Hello, I'm
              <span> Pramod Kushwah.</span>
            </h3>

            <p>
              I'm a Computer Science and Engineering student
              at Lovely Professional University, passionate
              about technology and building things for the web.
            </p>

            <p>
              I'm working towards becoming a Full Stack Web
              Developer. I enjoy learning how websites and
              applications work, exploring new technologies
              and turning ideas into practical projects.
            </p>

            <p>
              My journey is still in progress. I'm continuously
              improving my programming, development and
              problem-solving skills through consistent learning
              and hands-on practice.
            </p>

            <a
              href="#projects"
              className="about-work-link"
            >
              EXPLORE MY WORK
              <ArrowUpRight size={17} />
            </a>

          </motion.div>


          {/* ABOUT DETAILS */}

          <div className="about-details">

            <motion.div
              className="about-detail-card"
              whileHover={{ y: -4 }}
            >

              <div className="about-detail-icon">
                <GraduationCap size={23} />
              </div>

              <div>
                <span>EDUCATION</span>
                <strong>B.Tech in Computer Science</strong>
              </div>

            </motion.div>


            <motion.div
              className="about-detail-card"
              whileHover={{ y: -4 }}
            >

              <div className="about-detail-icon">
                <MapPin size={23} />
              </div>

              <div>
                <span>LOCATION</span>
                <strong>Agra, Uttar Pradesh</strong>
              </div>

            </motion.div>


            <motion.div
              className="about-detail-card"
              whileHover={{ y: -4 }}
            >

              <div className="about-detail-icon">
                <Code2 size={23} />
              </div>

              <div>
                <span>INTEREST</span>
                <strong>Full Stack Development</strong>
              </div>

            </motion.div>


            <motion.div
              className="about-detail-card"
              whileHover={{ y: -4 }}
            >

              <div className="about-detail-icon">
                <Target size={23} />
              </div>

              <div>
                <span>CURRENT GOAL</span>
                <strong>Build Real-World Projects</strong>
              </div>

            </motion.div>

          </div>

        </div>


        {/* MINDSET CARD */}

        <motion.div
          className="about-mindset"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <span>MY MINDSET</span>

          <h3>
            LEARN. BUILD. IMPROVE. REPEAT.
          </h3>

          <p>
            Every small step counts. Consistency is the key
            to becoming better every day.
          </p>

        </motion.div>


        {/* CV DOWNLOAD */}

        <div className="about-cv">

          <div>
            <span>MY RESUME</span>

            <h3>
              Want to know more about my journey?
            </h3>
          </div>

          <a
            href="/Pramod-Kushwah-CV.pdf"
            download="Pramod-Kushwah-CV.pdf"
            className="cv-download-button"
          >
            Download CV
            <Download size={18} />
          </a>

        </div>

      </section>


      {/* =================================================
          4. SKILLS SECTION
      ================================================= */}

      <section className="skills-section" id="skills">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <span className="section-eyebrow">
            MY TECH STACK
          </span>

          <h2>
            TOOLS OF MY
            <span> TRADE.</span>
          </h2>

          <p>
            Technologies I'm learning and using to turn ideas into reality.
          </p>

        </motion.div>


        <div className="skills-grid">

          {skillGroups.map((group, index) => {

            const Icon = group.icon;

            return (

              <motion.article
                className="skill-card"
                key={group.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12
                }}
              >

                <div className="skill-card-top">

                  <div className="skill-icon">
                    <Icon size={24} />
                  </div>

                  <span>{group.number}</span>

                </div>

                <h3>{group.title}</h3>

                <p>{group.description}</p>

                <div className="skill-tags">

                  {group.skills.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}

                </div>

              </motion.article>

            );

          })}

        </div>


        {/* CURRENTLY LEARNING */}

        <motion.div
          className="learning-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <div className="learning-icon">
            <BrainCircuit size={30} />
          </div>

          <div className="learning-content">

            <span>CURRENTLY LEARNING</span>

            <h3>
              DSA, Full Stack Development & Real-World Projects
            </h3>

            <p>
              Improving my problem-solving skills and building
              practical applications while learning new technologies.
            </p>

          </div>

          <Layers
            className="learning-decoration"
            size={65}
          />

        </motion.div>

      </section>


      {/* =================================================
          5. PROJECTS SECTION
      ================================================= */}

      <Projects />


      {/* =================================================
          6. CONTACT SECTION
      ================================================= */}

      <section className="contact-section" id="contact">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="section-eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            LET'S BUILD
            <span> SOMETHING.</span>
          </h2>

          <p>
            Have an idea, a project, or an opportunity?
            Tell me about it. I'd love to hear from you.
          </p>

        </motion.div>


        <div className="contact-layout">

          {/* CONTACT INFORMATION */}

          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span className="contact-card-label">
              LET'S CONNECT
            </span>

            <h3>
              Let's turn your
              <span> idea into reality.</span>
            </h3>

            <p>
              I'm open to discussing web development projects,
              freelance opportunities, collaborations and
              learning experiences.
            </p>

            <a
              href="mailto:pramodkushwah2912@gmail.com"
              className="contact-email-link"
            >
              <Mail size={19} />
              <span>pramodkushwah2912@gmail.com</span>
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-availability">
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </div>

          </motion.div>


          {/* CONTACT FORM */}

          <motion.form
            className="contact-form"
            action="https://formsubmit.co/pramodkushwah2912@gmail.com"
            method="POST"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            {/* FORMSUBMIT SETTINGS */}

            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Inquiry - PRAMOD.DEV"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            {/* AUTOMATIC REPLY TO CLIENT */}

            <input
              type="hidden"
              name="_autoresponse"
              value="Hi! Thank you for contacting PRAMOD.DEV. Your project inquiry has been successfully received. I will review your requirements and get back to you as soon as possible. Best regards, Pramod Kushwah."
            />

            <input
              type="hidden"
              name="_captcha"
              value="true"
            />


            {/* NAME AND EMAIL */}

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="contact-name">
                  YOUR NAME *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  minLength="2"
                  autoComplete="name"
                />

              </div>


              <div className="form-group">

                <label htmlFor="contact-email">
                  EMAIL ADDRESS *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />

              </div>

            </div>


            {/* PROJECT TYPE AND BUDGET */}

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="project-type">
                  PROJECT TYPE *
                </label>

                <select
                  id="project-type"
                  name="project_type"
                  defaultValue=""
                  required
                >

                  <option value="" disabled>
                    Select project type
                  </option>

                  <option value="Website Development">
                    Website Development
                  </option>

                  <option value="Frontend Development">
                    Frontend Development
                  </option>

                  <option value="Full Stack Application">
                    Full Stack Application
                  </option>

                  <option value="Portfolio Website">
                    Portfolio Website
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label htmlFor="project-budget">
                  ESTIMATED BUDGET
                </label>

                <select
                  id="project-budget"
                  name="budget"
                  defaultValue=""
                >

                  <option value="">
                    Select budget
                  </option>

                  <option value="Below ₹5,000">
                    Below ₹5,000
                  </option>

                  <option value="₹5,000 - ₹10,000">
                    ₹5,000 - ₹10,000
                  </option>

                  <option value="₹10,000 - ₹25,000">
                    ₹10,000 - ₹25,000
                  </option>

                  <option value="₹25,000+">
                    ₹25,000+
                  </option>

                  <option value="Not decided yet">
                    Not decided yet
                  </option>

                </select>

              </div>

            </div>


            {/* PROJECT MESSAGE */}

            <div className="form-group">

              <label htmlFor="contact-message">
                PROJECT DETAILS *
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me a little about your project..."
                rows="5"
                required
                minLength="10"
              />

            </div>


            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="contact-submit-button"
            >
              SEND MESSAGE
              <Send size={18} />
            </button>

            <p className="form-note">
              * Required fields. Your information will only be
              used to respond to your inquiry.
            </p>

          </motion.form>

        </div>

      </section>


      {/* =================================================
          7. PROFESSIONAL FOOTER
      ================================================= */}

      <footer className="portfolio-footer">

        <div className="footer-main">

          {/* BRAND COLUMN */}

          <div className="footer-brand">

            <a href="#home" className="portfolio-logo">
              PRAMOD<span>.DEV</span>
            </a>

            <p>
              An aspiring Full Stack Web Developer passionate
              about creating modern, responsive and meaningful
              digital experiences.
            </p>

            <div className="footer-status">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

          </div>


          {/* QUICK LINKS */}

          <div className="footer-column">

            <h3>QUICK LINKS</h3>

            <a href="#home">Home</a>
            <a href="#about">About Me</a>
            <a href="#skills">My Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>

          </div>


          {/* EXPLORE */}

          <div className="footer-column">

            <h3>EXPLORE</h3>

            <a href="#about">My Journey</a>
            <a href="#skills">Technologies</a>
            <a href="#projects">My Work</a>

            <a
              href="/Pramod-Kushwah-CV.pdf"
              download="Pramod-Kushwah-CV.pdf"
            >
              Download Resume
            </a>

          </div>


          {/* CONTACT */}

          <div className="footer-column footer-contact">

            <h3>GET IN TOUCH</h3>

            <span>
              Have an idea or opportunity?
            </span>

            <a href="mailto:pramodkushwah2912@gmail.com">
              <Mail size={16} />
              Email Me
              <ArrowUpRight size={15} />
            </a>

            <div className="footer-socials">

              <a
                href="https://github.com/Pramodkushwah"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <Code2 size={19} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Globe size={19} />
              </a>

              <a
                href="mailto:pramodkushwah2912@gmail.com"
                aria-label="Email"
                title="Email"
              >
                <Mail size={19} />
              </a>

            </div>

          </div>

        </div>


        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} PRAMOD.DEV
            <span> · </span>
            ALL RIGHTS RESERVED
          </p>

          <p>
            DESIGNED & BUILT WITH
            <span className="footer-heart"> ♥ </span>
            BY PRAMOD
          </p>

          <a href="#home" className="back-to-top">
            BACK TO TOP
            <ArrowUpRight size={15} />
          </a>

        </div>

      </footer>

    </motion.main>
  );
}

export default Portfolio;
