import { profile } from "../data.js";

export default function Contact() {
  return (
    <section className="block" id="contact">
      <h2 className="h">Contact</h2>
      <div className="links">
        <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="link" href={profile.github} target="_blank" rel="noopener">GitHub</a>
        <a className="link" href="https://wmsdev.pl" target="_blank" rel="noopener">WMS_DEV</a>
        <a className="link" href="https://www.linkedin.com/in/paulina-muzaj-378954223" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </section>
  );
}
