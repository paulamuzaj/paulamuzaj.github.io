import { Fragment } from "react";
import { papers } from "../data.js";

const ME = "P. Muzaj";

export default function Papers() {
  return (
    <section className="block" id="papers">
      <h2 className="h">Papers</h2>
      <ul className="pubs">
        {papers.map((p) => (
          <li key={p.title}>
            <p className="t">
              {p.url ? (
                <a className="paper-link" href={p.url} target="_blank" rel="noopener">{p.title}</a>
              ) : (
                p.title
              )}
            </p>
            <p className="meta">
              {p.authors.map((a, i) => (
                <Fragment key={a}>
                  {i > 0 && ", "}
                  {a === ME ? <b>{a}</b> : a}
                </Fragment>
              ))}
              {" — "}{p.href ? <a href={p.href} target="_blank" rel="noopener">{p.venue}</a> : p.venue}{p.rest}, {p.year}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
