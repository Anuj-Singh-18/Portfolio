import styles from "./Projects.module.css";

const Projects = () => {
  return (
    <section className={styles.container} id="projects">
      <h2 className={styles.title}>Projects</h2>
      <div className={styles.projects}>
        <div className={styles.project}>
          <img src="/project1.png" className={styles.image}></img>
          <p className={styles.projectTitle}>
            Building a Complete Online Shopping Solution: A Fully Functional
            E-Commerce Website with Responsive Design and Modern Web
            Technologies
          </p>
        </div>
        <div className={styles.project}>
          <img src="/project2.jpg" className={styles.image}></img>
          <p className={styles.projectTitle}>
            YouTube Clone Project – A Fully Functional Video Website Designed
            for a Smooth Viewing Experience
          </p>
        </div>
        <div className={styles.project}>
          <img src="/project3.png" className={styles.image}></img>
          <p className={styles.projectTitle}>
            Bat Ball Stump – An Interactive Cricket Mini Game Designed for Fun
            and User Engagement
          </p>
        </div>
        <div className={styles.project}>
          <img src="/project4.png" className={styles.image}></img>
          <p className={styles.projectTitle}>
            To-Do List App – A Task Management Project with Clean Design and
            Interactive Features
          </p>
        </div>
      </div>
    </section>
  );
};
export default Projects;
