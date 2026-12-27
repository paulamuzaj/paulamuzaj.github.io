import CopyEmail from "./CopyEmail.jsx";
import Icon from "./Icon.jsx";
import { profile } from "../data.js";

export default function Contact() {
  return (
    <section className="block" id="contact">
      <h2 className="h">Contact</h2>
      <div className="links">
        <CopyEmail email={profile.email} />
        <a className="link" href={profile.github} target="_blank" rel="noopener"><Icon name="github" />GitHub</a>
        <a className="link" href="https://wmsdev.pl" target="_blank" rel="noopener"><Icon name="wmsdev" />WMS_DEV</a>
        <a className="link" href="https://www.linkedin.com/in/paulina-muzaj-378954223" target="_blank" rel="noopener"><Icon name="linkedin" />LinkedIn</a>
      </div>
    </section>
  );
}
