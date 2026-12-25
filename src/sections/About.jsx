
/*
===========================================================
PROJECT: PRAMOD.DEV
FILE: About.jsx

FEATURES:
1. About introduction
2. Education information
3. Personal details
4. Current learning goals
5. Explore My Work button
6. Download CV button
===========================================================
*/

import { motion } from "framer-motion";

import {
  GraduationCap,
  Code2,
  MapPin,
  Target,
  ArrowUpRight,
  Download
} from "lucide-react";


function About() {

  const details = [
    {
      icon: GraduationCap,
      label: "EDUCATION",
      value: "B.Tech in Computer Science"
    },
    {
      icon: MapPin,
      label: "LOCATION",
      value: "Agra, Uttar Pradesh"
    },
    {
      icon: Code2,
      label: "INTEREST",
      value: "Full Stack Development"
    },
    {
      icon: Target,
      label: "CURRENT GOAL",
      value: "Build real-world projects"
    }
  ];


  return (

    <section className="about-section" id="about">

      {/* Section heading */}

      <motion.div

        className="about-heading"

        initial={{ opacity: 0, y: 30 }}

        whileInView={{ opacity: 1, y: 0 }}

        viewport={{ once: true, amount: 0.3 }}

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


      {/* Main About layout */}

      <div className="about-grid">

        {/* Left side */}

        <motion.div

          className="about-main-card"

          initial={{ opacity: 0, x: -35 }}

          whileInView={{ opacity: 1, x: 0 }}

          viewport={{ once: true, amount: 0.2 }}

          transition={{ duration: 0.7 }}

        >

          <span className="about-card-label">
            WHO I AM
          </span>

          <h3>
            Hello, I'm <span>Pramod Kushwah.</span>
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


          {/* About action buttons */}

          <div className="about-actions">

            {/* Explore projects */}

            <a
              href="#projects"
              className="about-project-link"
            >

              EXPLORE MY WORK

              <ArrowUpRight size={17} />

            </a>


            {/* Download CV */}

            <a
              href="/cv/Pramod-Kushwah-CV.pdf"
              download="Pramod-Kushwah-CV.pdf"
              className="about-cv-button"
            >

              <Download size={17} />

              DOWNLOAD CV

            </a>

          </div>

        </motion.div>


        {/* Right side details */}

        <motion.div

          className="about-details"

          initial={{ opacity: 0, x: 35 }}

          whileInView={{ opacity: 1, x: 0 }}

          viewport={{ once: true, amount: 0.2 }}

          transition={{ duration: 0.7 }}

        >

          {details.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div

                className="about-detail-card"

                key={item.label}

                initial={{ opacity: 0, y: 20 }}

                whileInView={{ opacity: 1, y: 0 }}

                viewport={{ once: true }}

                transition={{
                  delay: index * 0.12,
                  duration: 0.5
                }}

              >

                <div className="about-detail-icon">
                  <Icon size={21} />
                </div>

                <div className="about-detail-text">

                  <span>{item.label}</span>

                  <strong>{item.value}</strong>

                </div>

              </motion.div>

            );

          })}

        </motion.div>

      </div>


      {/* Bottom statement */}

      <motion.div

        className="about-bottom"

        initial={{ opacity: 0, y: 20 }}

        whileInView={{ opacity: 1, y: 0 }}

        viewport={{ once: true }}

        transition={{ duration: 0.7 }}

      >

        <span>MY MINDSET</span>

        <h3>
          LEARN. BUILD. IMPROVE. REPEAT.
        </h3>

        <p>
          Every project is an opportunity to become better
          than yesterday.
        </p>

      </motion.div>

    </section>

  );

}


export default About;
