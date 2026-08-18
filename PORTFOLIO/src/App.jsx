import styles from "./App.module.css";
import Navbar from "./Components/Navbar";
import Intro from "./Components/Intro";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";

import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  return (
    <div className={styles.App}>
      <Navbar />
      <main>
        <Intro />
        <About />
        <Experience />
        <Projects />
      </main>
      <Contact />
    </div>
  );
}

export default App;
