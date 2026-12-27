import { useRef } from "react";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Papers from "./components/Papers.jsx";
import Stack from "./components/Stack.jsx";
import Contact from "./components/Contact.jsx";
import TextBackdrop from "./components/TextBackdrop.jsx";
import Piercing from "./components/Piercing.jsx";
import { profile } from "./data.js";

export default function App() {
  const leftRef = useRef(null);
  return (
    <div className="layout">
      <div className="left-wrap">
        <aside className="left" ref={leftRef}>
          <div className="left-inner">
            <Hero />
            <Stack />
            <Papers />
            <Contact />
            <footer className="meta">© {new Date().getFullYear()} {profile.name}</footer>
          </div>
          <TextBackdrop target={leftRef} />
        </aside>
        <Piercing target={leftRef} inline />
      </div>
      <main className="right">
        <Projects />
      </main>
      <Piercing />
    </div>
  );
}
