import { useEffect, useState } from "react";

const STEP = 6;
const MARGIN = 32;
const REACH = 16;
const PAD = 60;

export default function TextBackdrop({ target }) {
  const [shape, setShape] = useState(null);

  useEffect(() => {
    const box = target.current;
    const inner = box.querySelector(".left-inner");
    const phone = window.matchMedia("(max-width: 800px)");

    const update = () => {
      if (!phone.matches) return setShape(null);
      const o = box.getBoundingClientRect();
      const lines = [];
      const walker = document.createTreeWalker(inner, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) {
        range.selectNodeContents(walker.currentNode);
        for (const r of range.getClientRects()) lines.push({ top: r.top - o.top, bottom: r.bottom - o.top, right: r.right - o.left });
      }
      if (!lines.length) return;
      const end = Math.max(...lines.map((l) => l.bottom)) + 8;

      const raw = [];
      for (let y = -PAD; y <= end; y += STEP) {
        const near = lines.filter((l) => l.top - REACH <= y && l.bottom + REACH >= y).map((l) => l.right);
        raw.push(near.length ? Math.max(...near) : 90);
      }
      const edge = raw.map((x, i) => {
        const part = raw.slice(Math.max(0, i - 2), i + 3);
        return Math.max(x, part.reduce((a, b) => a + b, 0) / part.length) + MARGIN;
      });
      const pts = edge.map((x, i) => `${Math.round(x + PAD)},${i * STEP}`);
      const h = (edge.length - 1) * STEP;
      setShape({ d: `M0,0 L${pts.join(" ")} L0,${h} Z`, w: Math.round(o.width) + 2 * PAD, h: h + PAD });
    };

    update();
    document.fonts?.ready.then(update);
    const ro = new ResizeObserver(update);
    ro.observe(inner);
    phone.addEventListener("change", update);
    return () => { ro.disconnect(); phone.removeEventListener("change", update); };
  }, [target]);

  if (!shape) return null;
  return (
    <div className="text-backdrop" aria-hidden="true">
      <svg width={shape.w} height={shape.h} style={{ left: -PAD, top: -PAD }}><path d={shape.d} /></svg>
    </div>
  );
}
