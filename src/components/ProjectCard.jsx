import Topology from "./Topology.jsx";

function Section({ label, text, items }) {
  return (
    <div className="section">
      {label && <p className="meta proto-label">{label}</p>}
      {text && <p>{text}</p>}
      {items && (
        <ul className="pts">
          {items.map((it) => <li key={it}>{it}</li>)}
        </ul>
      )}
    </div>
  );
}

export default function ProjectCard({ index, project: p }) {
  return (
    <article className={["card", p.invert && "invert", p.cover && "cover", p.seeThrough && "see-through"].filter(Boolean).join(" ")}>
      <div className="card-top meta">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{p.kind}</span>
      </div>

      {p.figure && (
        <div className={["card-figure", p.figureStyle && `figure-${p.figureStyle}`, p.figure.length < 3 && "figure-natural"].filter(Boolean).join(" ")}
          style={p.figure.length < 3 ? { gridTemplateColumns: `repeat(${p.figure.length}, minmax(0, 1fr))` } : undefined}>
          {p.figure.map((f) => (
            <figure key={f.src}>
              {f.caption && <figcaption className="meta">{f.caption}</figcaption>}
              <img src={f.src} alt={f.alt} loading="lazy" className={f.pixel ? "pixel" : undefined} />
            </figure>
          ))}
        </div>
      )}

      {p.topology && (
        <div className="card-intro">
          <Topology {...p.topology} />
          {p.intro && <div>{p.intro.map((s) => <Section key={s.text} {...s} />)}</div>}
        </div>
      )}

      <div className="card-body">
        <h3>{p.title}</h3>
        <p className="sub">{p.sub}</p>

        {p.brief?.map((s) => <Section key={s.label} {...s} />)}
        {p.diagram && <div className="diagram see-through"><img src={p.diagram.src} alt={p.diagram.alt} loading="lazy" /></div>}

        {p.protocol && (
          <div className="protocol">
            <p className="meta proto-label">Protocol</p>
            <p className="proto-text">{p.protocol.text}</p>
            <ol className="stages meta">
              {p.protocol.stages.map((st, i) => (
                <li key={st}><span className="stage-n">{i + 1}</span>{st}</li>
              ))}
            </ol>
          </div>
        )}

        {p.stats && (
          <dl className="stats">
            {p.stats.map(([value, label]) => (
              <div key={label}><dt>{value}</dt><dd className="meta">{label}</dd></div>
            ))}
          </dl>
        )}

        {p.points && (
          <ul className="pts">
            {p.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        )}

        {p.result && <Section {...p.result} />}

        <p className="meta tags">{p.tags.join(" / ")}</p>

        <div className="links">
          {p.links.map(({ label, href }) => (
            <a
              key={label}
              className="link"
              href={href}
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
            >
              {label}
            </a>
          ))}
          {p.cornerNote && <span className="meta corner-note">{p.cornerNote}</span>}
        </div>
      </div>
    </article>
  );
}
