import styles from "./Projects.module.css";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "A responsive online shopping website focused on a clean interface and smooth user experience.",
      image: "/project1.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      live: "#",
      github: "#",
    },
    {
      title: "YouTube Clone",
      description:
        "A video-platform inspired website designed with a responsive layout and user-friendly browsing experience.",
      image: "/project2.jpg",
      technologies: ["HTML", "CSS", "JavaScript"],
      live: "#",
      github: "#",
    },
    {
      title: "Bat Ball Stump Game",
      description:
        "An interactive cricket mini-game featuring user interaction and game logic for an engaging experience.",
      image: "/project3.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      live: "#",
      github: "#",
    },
    {
      title: "To-Do List App",
      description:
        "A simple task management application with a clean interface and interactive task functionality.",
      image: "/project4.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      live: "#",
      github: "#",
    },
  ];

  return (
    <section className={styles.container} id="projects">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>What I've built</p>

        <h2 className={styles.title}>
          My <span>Projects</span>
        </h2>

        <p className={styles.subtitle}>
          A selection of projects that showcase my frontend development skills,
          creativity and problem-solving approach.
        </p>
      </div>

      <div className={styles.projects}>
        {projects.map((project) => (
          <article className={styles.project} key={project.title}>
            <div className={styles.imageWrapper}>
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                className={styles.image}
              />
            </div>

            <div className={styles.projectContent}>
              <h3 className={styles.projectTitle}>{project.title}</h3>

              <p className={styles.description}>{project.description}</p>

              <div className={styles.technologies}>
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className={styles.projectLinks}>
                <a
                  href={project.live}
                  className={styles.liveButton}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                  <i className="bi bi-box-arrow-up-right"></i>
                </a>

                <a
                  href={project.github}
                  className={styles.githubButton}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-github"></i>
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
