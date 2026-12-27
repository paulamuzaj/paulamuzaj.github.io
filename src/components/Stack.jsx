import { stack } from "../data.js";

export default function Stack() {
  return (
    <section className="block" id="stack">
      <h2 className="h">Stack</h2>
      <dl className="stack">
        {stack.map(([title, body]) => (
          <div key={title}><dt className="meta">{title}</dt><dd>{body}</dd></div>
        ))}
      </dl>
    </section>
  );
}
