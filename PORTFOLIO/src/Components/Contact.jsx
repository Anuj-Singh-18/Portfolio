import styles from "./Contact.module.css";

const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src="/instagram.png" alt="Instagram icon" />
          <a href="#">anuj_jadoun_18</a>
        </li>
        <li className={styles.link}>
          <img src="/gmail.png" alt="Email icon" />
          <a href="mailto:anujthakurs2003@gmail.com" target="_blank">
            anujthakurs2003
          </a>
        </li>
        <li className={styles.link}>
          <img src="/linkedin.png" alt="LinkedIn icon" />
          <a
            href="https://www.linkedin.com/in/anuj-singh-482205291/"
            target="_blank"
          >
            linkedin.com/Anuj Singh
          </a>
        </li>
        <li className={styles.link}>
          <img src="/github.png" alt="Github icon" />
          <a href="https://github.com/Anuj-Singh-18" target="_blank">
            github.com/Anuj-Singh-18
          </a>
        </li>
      </ul>
    </footer>
  );
};
export default Contact;
