import styles from "./Contact.module.css";

const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.content}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>Get in touch</p>

          <h2>
            Let's <span>Connect</span>
          </h2>

          <p className={styles.description}>
            I'm always open to discussing new opportunities, projects, or ideas.
            Feel free to reach out through any of the platforms below.
          </p>
        </div>

        <div className={styles.links}>
          <a href="mailto:anujthakurs2003@gmail.com" className={styles.link}>
            <div className={styles.iconWrapper}>
              <img src="/gmail.png" alt="" />
            </div>

            <div>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>anujthakurs2003@gmail.com</span>
            </div>

            <i className="bi bi-arrow-up-right"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/anuj-singh-482205291/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <div className={styles.iconWrapper}>
              <img src="/linkedin.png" alt="" />
            </div>

            <div>
              <span className={styles.label}>LinkedIn</span>
              <span className={styles.value}>Anuj Singh</span>
            </div>

            <i className="bi bi-arrow-up-right"></i>
          </a>

          <a
            href="https://github.com/Anuj-Singh-18"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <div className={styles.iconWrapper}>
              <img src="/github.png" alt="" />
            </div>

            <div>
              <span className={styles.label}>GitHub</span>
              <span className={styles.value}>Anuj-Singh-18</span>
            </div>

            <i className="bi bi-arrow-up-right"></i>
          </a>

          <a
            href="https://www.instagram.com/anuj_jadoun_18/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <div className={styles.iconWrapper}>
              <img src="/instagram.png" alt="" />
            </div>

            <div>
              <span className={styles.label}>Instagram</span>
              <span className={styles.value}>@anuj_jadoun_18</span>
            </div>

            <i className="bi bi-arrow-up-right"></i>
          </a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>© {new Date().getFullYear()} Anuj Singh. All rights reserved.</p>

        <a href="#home">
          Back to top <i className="bi bi-arrow-up"></i>
        </a>
      </div>
    </footer>
  );
};

export default Contact;
