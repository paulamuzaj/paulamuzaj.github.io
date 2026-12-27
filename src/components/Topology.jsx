// Star coupling graph (hub in the centre, four leaves in the corners) drawn as plain SVG.
// Leaves are given in order: top-left, top-right, bottom-left, bottom-right.
// The edge with the highest fidelity is drawn thicker.
const S = 200;
const CORNERS = [[40, 40], [160, 40], [40, 160], [160, 160]];
const HUB = [S / 2, S / 2];
const R = 15;

export default function Topology({ hub, leaves, caption }) {
  const best = Math.max(...leaves.map(([, f]) => f));
  return (
    <figure className="topology">
      <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={caption}>
        {leaves.map(([name, f], i) => {
          const [x, y] = CORNERS[i];
          const k = R / Math.hypot(HUB[0] - x, HUB[1] - y); // stop the line at the circle edge
          const mx = (x + HUB[0]) / 2, my = (y + HUB[1]) / 2;
          let angle = (Math.atan2(HUB[1] - y, HUB[0] - x) * 180) / Math.PI;
          if (angle > 90) angle -= 180;
          if (angle < -90) angle += 180;
          // label sits above the line, on the outer side of the square
          const off = y < HUB[1] ? -6 : 12;
          return (
            <g key={name}>
              <line x1={x + (HUB[0] - x) * k} y1={y + (HUB[1] - y) * k} x2={HUB[0] - (HUB[0] - x) * k} y2={HUB[1] - (HUB[1] - y) * k} stroke="currentColor" strokeWidth={f === best ? 4 : 1.25} />
              <text className="t-edge" transform={`translate(${mx} ${my}) rotate(${angle}) translate(0 ${off})`} textAnchor="middle">
                {f.toFixed(4)}
              </text>
            </g>
          );
        })}
        {[[hub, ...HUB], ...leaves.map(([n], i) => [n, ...CORNERS[i]])].map(([n, x, y]) => (
          <g key={n}>
            <circle cx={x} cy={y} r={R} fill="none" stroke="currentColor" strokeWidth="1.25" />
            <text className="t-node" x={x} y={y} textAnchor="middle" dominantBaseline="central">{n}</text>
          </g>
        ))}
      </svg>
      <figcaption className="meta">{caption}</figcaption>
    </figure>
  );
}
