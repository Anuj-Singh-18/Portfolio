import styles from "./About.module.css";

const About = () => {
  return (
    <section className={styles.container} id="about">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Get to know me</p>
        <h2 className={styles.title}>
          About <span>Me</span>
        </h2>
        <p className={styles.subtitle}>
          A little about my journey, what I enjoy building, and where I want to
          grow as a developer.
        </p>
      </div>

      <div className={styles.content}>
        <div className={styles.aboutItems}>
          <article className={styles.aboutItem}>
            <div className={styles.iconWrapper}>
              <img src="/cursorIcon.png" alt="" />
            </div>

            <div className={styles.aboutItemText}>
              <h3>Introduction</h3>
              <p>
                I'm a frontend web developer focused on building responsive,
                user-friendly and optimized websites. As a B.Tech IT student and
                fresher, I'm eager to learn, improve my skills and contribute to
                meaningful web projects.
              </p>
            </div>
          </article>

          <article className={styles.aboutItem}>
            <div className={styles.iconWrapper}>
              <img src="/serverIcon.png" alt="" />
            </div>

            <div className={styles.aboutItemText}>
              <h3>My Journey</h3>
              <p>
                I started my web development journey by experimenting with small
                projects and gradually expanding my skills. Exploring
                technologies like JavaScript and React has helped me develop a
                strong interest in problem-solving and building interactive web
                experiences.
              </p>
            </div>
          </article>

          <article className={styles.aboutItem}>
            <div className={styles.iconWrapper}>
              <img src="/goal.png" alt="" />
            </div>

            <div className={styles.aboutItemText}>
              <h3>My Goals</h3>
              <p>
                My goal is to begin my career in a professional development
                environment where I can apply my skills, learn from experienced
                developers and grow into a versatile frontend developer.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
