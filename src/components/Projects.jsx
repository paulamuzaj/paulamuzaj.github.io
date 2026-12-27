import ProjectCard from "./ProjectCard.jsx";
import { projects, profile } from "../data.js";

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="h">Projects ({projects.length})</h2>
      <div className="cards">
        {projects.map((p, i) => <ProjectCard key={p.title} index={i} project={p} />)}
      </div>
      <p className="more">
        <a className="link" href={profile.github} target="_blank" rel="noopener">More on GitHub</a>
      </p>
    </section>
  );
}
