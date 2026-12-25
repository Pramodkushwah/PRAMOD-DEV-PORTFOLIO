
/*
===========================================================
PROJECT: PRAMOD.DEV
FILE: Projects.jsx

PURPOSE:
Showcase personal and upcoming projects.

PROJECTS:
1. PRAMOD.DEV - Building
2. TaskFlow - Planned
===========================================================
*/

import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Code2,
  Layers,
  Clock3
} from "lucide-react";


const projects = [
  {
    number: "01",
    name: "PRAMOD.DEV",
    category: "PERSONAL DEVELOPER PORTFOLIO",
    status: "BUILDING",
    description:
      "A personal portfolio showcasing my developer journey, technical skills and projects through a modern interactive experience.",
    technologies: ["React", "Vite", "Framer Motion", "CSS"],
    icon: Code2,
    statusType: "building"
  },
  {
    number: "02",
    name: "TaskFlow",
    category: "TASK MANAGEMENT WEB APP",
    status: "PLANNED",
    description:
      "An upcoming task management application designed to organize daily tasks, track progress and improve productivity.",
    technologies: ["React", "JavaScript", "CSS"],
    icon: Layers,
    statusType: "planned"
  }
];


function Projects() {

  return (

    <section className="projects-section" id="projects">

      {/* Heading */}

      <motion.div
        className="projects-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >

        <span className="section-eyebrow">
          MY SELECTED WORK
        </span>

        <h2>
          PROJECTS THAT
          <span> DEFINE ME.</span>
        </h2>

        <p>
          A collection of things I'm building and exploring.
        </p>

      </motion.div>


      {/* Project cards */}

      <div className="projects-grid">

        {projects.map((project, index) => {

          const Icon = project.icon;

          return (

            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15
              }}
            >

              {/* Preview area */}

              <div className="project-preview">

                <div className="project-preview-top">

                  <span>PROJECT / {project.number}</span>

                  <span className={`project-status ${project.statusType}`}>
                    {project.status}
                  </span>

                </div>

                <div className="project-preview-center">

                  <div className="project-preview-icon">
                    <Icon size={48} />
                  </div>

                  <h3>{project.name}</h3>

                  <span>{project.category}</span>

                </div>

                <span className="project-preview-number">
                  {project.number}
                </span>

              </div>


              {/* Project information */}

              <div className="project-info">

                <div className="project-info-heading">

                  <span>{project.category}</span>

                  <h3>{project.name}</h3>

                </div>

                <p>{project.description}</p>


                {/* Technologies */}

                <div className="project-tech">

                  {project.technologies.map((technology) => (

                    <span key={technology}>
                      {technology}
                    </span>

                  ))}

                </div>


                {/* Project availability */}

                <div className="project-footer">

                  <span className="project-footer-status">

                    {project.statusType === "building" ? (
                      <>
                        <Code2 size={15} />
                        Currently building
                      </>
                    ) : (
                      <>
                        <Clock3 size={15} />
                        Coming soon
                      </>
                    )}

                  </span>

                  <span className="project-arrow">
                    <ArrowUpRight size={19} />
                  </span>

                </div>

              </div>

            </motion.article>

          );

        })}

      </div>


      {/* Bottom note */}

      <motion.div
        className="projects-bottom"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        MORE IDEAS. MORE PROJECTS. MORE TO BUILD.

      </motion.div>

    </section>

  );

}


export default Projects;
