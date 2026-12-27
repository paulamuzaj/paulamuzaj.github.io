import { useEffect, useRef, useState } from "react";

const PARTS = { head: "/images/pin-head-v3.png", rod: "/images/pin-rod-v3.png", end: "/images/pin-tail-v3.png" };

// Custom scrollbar drawn as the cocktail pin cut from the photo (public/images/pin-*-v3.png):
// a bead on each end, the rod stretches with the thumb length. Scrolls the page (no target) or an element (target ref).
export default function Piercing({ target, inline = false }) {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const [m, setM] = useState({ top: 0, size: 0, show: false });

  const getEl = () => target?.current ?? document.scrollingElement;

  useEffect(() => {
    const el = getEl();
    const scroller = target?.current ?? window;
    const update = () => {
      const t = trackRef.current;
      if (!el || !t) return;
      const track = t.clientHeight;
      const { scrollTop, scrollHeight, clientHeight } = el;
      const max = scrollHeight - clientHeight;
      const size = Math.round(Math.min(track, Math.max((track * clientHeight) / scrollHeight, 72))); // whole px: no seams between parts
      setM({ show: max > 1, size, top: max > 0 ? Math.round((scrollTop / max) * (track - size)) : 0 });
    };
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const ro = new ResizeObserver(update);
    ro.observe(target?.current ?? document.body);
    if (target?.current?.firstElementChild) ro.observe(target.current.firstElementChild);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro.disconnect();
    };
  }, [target]);

  const ratio = () => {
    const el = getEl();
    const track = trackRef.current.clientHeight;
    return (el.scrollHeight - el.clientHeight) / Math.max(track - m.size, 1);
  };

  const onThumbDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, start: getEl().scrollTop, ratio: ratio() };
  };
  const onThumbMove = (e) => {
    if (!drag.current) return;
    getEl().scrollTop = drag.current.start + (e.clientY - drag.current.y) * drag.current.ratio;
  };
  const onThumbUp = () => { drag.current = null; };

  const onTrackDown = (e) => {
    const rect = trackRef.current.getBoundingClientRect();
    const y = e.clientY - rect.top - m.size / 2;
    getEl().scrollTo({ top: y * ratio(), behavior: "smooth" });
  };

  return (
    <div
      ref={trackRef}
      className={`piercing${inline ? " inline" : ""}${m.show ? "" : " hidden"}`}
      onPointerDown={onTrackDown}
      aria-hidden="true"
    >
      <div
        className="thumb"
        style={{ height: m.size, transform: `translateY(${m.top}px)` }}
        onPointerDown={onThumbDown}
        onPointerMove={onThumbMove}
        onPointerUp={onThumbUp}
        onPointerCancel={onThumbUp}
      >
        <img className="pin-head" src={PARTS.head} alt="" draggable="false" />
        <span className="pin-rod" style={{ backgroundImage: `url(${PARTS.rod})` }} />
        <img className="pin-tip" src={PARTS.end} alt="" draggable="false" />
      </div>
    </div>
  );
}
