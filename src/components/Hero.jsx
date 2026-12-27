import { profile } from "../data.js";

export default function Hero() {
  const { lede } = profile;
  return (
    <header className="block" id="top">
      <h1>{profile.name}</h1>
      <p className="meta">{profile.tagline}</p>
      <p className="lede">{lede.before}{lede.mark}{lede.after}</p>
      <dl className="facts">
        {profile.facts.map(([k, v, href]) => (
          <div key={k}><dt className="meta">{k}</dt><dd>{href ? <a href={href} target="_blank" rel="noreferrer">{v}</a> : v}</dd></div>
        ))}
      </dl>
    </header>
  );
}
