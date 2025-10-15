import styles from "./About.module.css";
//import "bootstrap/dist/css/bootstrap.min.css";

const About = () => {
  return (
    <>
      <section className={styles.container} id="about">
        <h2 className={styles.title}>About</h2>
        <div className={styles.content}>
          <ul className={styles.aboutItems}>
            <li className={styles.aboutItem}>
              <img src="/cursorIcon.png" alt="image"></img>
              <div className={styles.aboutItemtext}>
                <h3>Introduction</h3>
                <p>
                  I'm a frontend web developer with expertise in building
                  responsive and optimized sites. As a fresher, I’m eager to
                  keep learning, improving my skills, and contributing to
                  impactful web projects.
                </p>
              </div>
            </li>
            <li className={styles.aboutItem}>
              <img src="/serverIcon.png" alt="image"></img>
              <div className={styles.aboutItemtext}>
                <h3>Journey</h3>
                <p>
                  I started my journey in web development by experimenting with
                  small projects, gradually improving my skills and exploring
                  modern frameworks like React. I enjoy the process of
                  problem-solving and bringing creativity into coding.
                </p>
              </div>
            </li>
            <li className={styles.aboutItem}>
              <img src="/goal.png" alt="image"></img>
              <div className={styles.aboutItemtext}>
                <h3>Goals</h3>
                <p>
                  As a fresher, my goal is to work on exciting projects where I
                  can apply my skills, learn from experienced professionals, and
                  grow into a versatile frontend developer.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};
export default About;
