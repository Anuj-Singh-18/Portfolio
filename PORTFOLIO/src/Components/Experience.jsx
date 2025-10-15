import React from "react";

import styles from "./Experience.module.css";

const Experience = () => {
  return (
    <section className={styles.container} id="skills">
      <h2 className={styles.title}>Skills</h2>
      <div className={styles.content}>
        <div className={styles.skills}>
          <div className={styles.skill}>
            <img src="/html.png"></img>
            <p>HTML</p>
          </div>
          <div className={styles.skill}>
            <img src="/css.png"></img>
            <p>CSS</p>
          </div>
          <div className={styles.skill}>
            <img src="/javascript.png"></img>
            <p>JAVASCRIPT</p>
          </div>
          <div className={styles.skill}>
            <img src="/react.png"></img>
            <p>REACT</p>
          </div>
          <div className={styles.skill}>
            <img src="/Python.png"></img>
            <p>PYTHON</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Experience;
