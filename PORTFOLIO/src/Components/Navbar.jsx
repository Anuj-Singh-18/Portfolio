import styles from "./Navbar.module.css";
import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <a className={styles.title} href="/">
        Portfolio
      </a>
      <div className={styles.menu}>
        <a onClick={() => setMenuOpen(!menuOpen)}>
          <i className={`bi bi-list ${styles.menuBtn}`}></i>
        </a>
        <ul
          className={`nav justify-content-end ${styles.menuItems} ${
            menuOpen && styles.menuOpen
          }`}
          onClick={() => setMenuOpen(false)}
        >
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="#about">
              About
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#skills">
              Skills
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#projects">
              Projects
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#Contact">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;
