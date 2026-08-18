import styles from "./Experience.module.css";

const Experience = () => {
  const skills = [
    {
      name: "HTML",
      image: "/html.png",
      category: "Frontend",
    },
    {
      name: "CSS",
      image: "/css.png",
      category: "Frontend",
    },
    {
      name: "JavaScript",
      image: "/javascript.png",
      category: "Frontend",
    },
    {
      name: "React",
      image: "/react.png",
      category: "Frontend",
    },
    {
      name: "Python",
      image: "/Python.png",
      category: "Programming",
    },
    {
      name: "Microsoft Excel",
      image: "/excel.jpg",
      category: "Data & Productivity",
    },
  ];

  return (
    <section className={styles.container} id="skills">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>What I work with</p>

        <h2 className={styles.title}>
          My <span>Skills</span>
        </h2>

        <p className={styles.subtitle}>
          Technologies and tools I use to build modern and responsive web
          experiences.
        </p>
      </div>

      <div className={styles.skills}>
        {skills.map((skill) => (
          <article className={styles.skill} key={skill.name}>
            <div className={styles.iconWrapper}>
              <img src={skill.image} alt={`${skill.name} icon`} />
            </div>

            <div className={styles.skillInfo}>
              <h3>{skill.name}</h3>
              <span>{skill.category}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
