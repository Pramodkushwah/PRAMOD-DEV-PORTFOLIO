
/*
===========================================================
PROJECT: PRAMOD.DEV
FILE: Skills.jsx

PURPOSE:
Showcase technical skills and current learning areas.

FEATURES:
1. Frontend development
2. Programming languages
3. Tools and technologies
4. Current learning focus
===========================================================
*/

import { motion } from "framer-motion";

import {
  Code2,
  Globe,
  Terminal,
  Database,
  Layers,
  BrainCircuit
} from "lucide-react";


const skillGroups = [
  {
    title: "FRONTEND DEVELOPMENT",
    description: "Building responsive and interactive user interfaces.",
    icon: Globe,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React"
    ]
  },
  {
    title: "PROGRAMMING",
    description: "Learning programming fundamentals and problem solving.",
    icon: Code2,
    skills: [
      "C++",
      "Python"
    ]
  },
  {
    title: "DATABASE & BACKEND",
    description: "Exploring how applications store and manage data.",
    icon: Database,
    skills: [
      "SQL",
      "DBMS"
    ]
  },
  {
    title: "TOOLS & WORKFLOW",
    description: "Tools I use while learning and building projects.",
    icon: Terminal,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vite"
    ]
  }
];


function Skills() {

  return (

    <section className="skills-section" id="skills">

      {/* Section heading */}

      <motion.div
        className="skills-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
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


      {/* Skill cards */}

      <div className="skills-grid">

        {skillGroups.map((group, index) => {

          const Icon = group.icon;

          return (

            <motion.article
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1
              }}
            >

              <div className="skill-card-top">

                <div className="skill-icon">
                  <Icon size={23} />
                </div>

                <span className="skill-number">
                  0{index + 1}
                </span>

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


      {/* Learning focus */}

      <motion.div
        className="learning-card"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >

        <div className="learning-icon">
          <BrainCircuit size={25} />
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
          size={70}
        />

      </motion.div>

    </section>

  );

}


export default Skills;
