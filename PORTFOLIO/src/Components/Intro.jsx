import React from "react";
import styles from "./Intro.module.css";

const Intro = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I am Anuj Singh</h1>
        <p className={styles.description}>
          I'm a Frontend Web Developer skilled in HTML, CSS, JavaScript, and
          React.
        </p>
        <a
          href={`mailto:anujthakurs2003@gmail.com ${""}`}
          className={styles.contactBtn}
        >
          Contact Me
        </a>
      </div>
      <img src="/Anuj.jpeg" alt="Profile" className={styles.profile}></img>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
export default Intro;
