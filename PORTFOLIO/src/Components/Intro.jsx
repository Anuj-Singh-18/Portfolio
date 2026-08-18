import styles from "./Intro.module.css";

const Intro = () => {
  return (
    <section className={styles.container} id="home">
      <div className={styles.content}>
        <p className={styles.greeting}>Hello, I'm</p>

        <h1 className={styles.title}>
          Anuj Singh<span>.</span>
        </h1>

        <h2 className={styles.role}>
          Frontend Developer &amp; B.Tech IT Student
        </h2>

        <p className={styles.description}>
          I build responsive, interactive and user-friendly web experiences
          using HTML, CSS, JavaScript and React. I enjoy turning ideas into
          clean and functional websites while continuously improving my skills.
        </p>

        <div className={styles.buttons}>
          <a href="#projects" className={styles.primaryBtn}>
            View My Work
            <i className="bi bi-arrow-right"></i>
          </a>

          <div className={styles.buttons}>
            <a href="#contact" className={styles.contactBtn}>
              Contact Me
            </a>

            <a
              href="/Anuj_Singh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.resumeBtn}
            >
              Download Resume
              <i className="bi bi-download"></i>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.imageWrapper}>
        <div className={styles.imageGlow}></div>
        <img
          src="/Anuj.jpeg"
          alt="Anuj Singh - Frontend Developer"
          className={styles.profile}
        />
      </div>

      <div className={styles.topBlur}></div>
      <div className={styles.bottomBlur}></div>
    </section>
  );
};

export default Intro;
