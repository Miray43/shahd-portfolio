import { useCallback, useEffect, useRef, useState } from 'react';
import { certificates } from './data';

const N = certificates.length;
const mod = (v: number) => ((v % N) + N) % N;
const wrap = (k: number) => mod(k + N / 2) - N / 2; // المسافة الأقصر من الوسط

// أوضاع البطاقات حسب بعدها عن الوسط: [إزاحة أفقية٪, رأسية٪, ميلان°, تكبير, شفافية, إضاءة]
const POSES = [[0, 0, 0, 1, 1, 1], [62, 0, 7, 0.55, 0.75, 0.7], [80, -28, 16, 0.35, 0.4, 0.55], [0, 0, 0, 0.2, 0, 0.5]];

function place(el: HTMLElement, k: number) {
  const d = Math.min(Math.abs(k), 3), a = Math.floor(d), b = Math.min(a + 1, 3), f = d - a;
  const [x, y, r, s, o, light] = POSES[a].map((v, i) => v + (POSES[b][i] - v) * f);
  const side = -Math.sign(k);
  el.style.transform = `translate(calc(-50% + ${side * x}%), ${y}%) rotate(${-side * r}deg) scale(${s})`;
  el.style.opacity = String(o);
  el.style.filter = `brightness(${light})`;
  el.style.zIndex = String(10 - Math.round(d * 2));
  el.style.pointerEvents = o < 0.1 ? 'none' : 'auto';
}

/** مسرح الشهادات: تنسحب باليد، والضغط يكبّرها */
export default function Certificates() {
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const s = useRef({ pos: 0, target: 0, down: false, x: 0, startX: 0, startPos: 0, v: 0, moved: false });
  const [front, setFront] = useState(0);
  const [drag, setDrag] = useState(false);
  const [zoom, setZoom] = useState(false);

  const goTo = useCallback((i: number) => {
    const c = s.current;
    c.target = c.pos + wrap(i - c.pos);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const c = s.current;
      if (!c.down) c.pos += (c.target - c.pos) * 0.12;
      items.current.forEach((el, i) => el && place(el, wrap(i - c.pos)));
      setFront(mod(Math.round(c.pos)));
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(false);
      if (e.key === 'ArrowLeft') goTo(mod(Math.round(s.current.target) + 1));
      if (e.key === 'ArrowRight') goTo(mod(Math.round(s.current.target) - 1));
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [goTo]);

  const spacing = () => (items.current[0]?.offsetWidth ?? 600) * 0.6;
  const down = (e: React.PointerEvent) => {
    Object.assign(s.current, { down: true, moved: false, x: e.clientX, startX: e.clientX, startPos: s.current.pos, v: 0 });
  };
  const move = (e: React.PointerEvent) => {
    const c = s.current;
    if (!c.down) return;
    if (!c.moved && Math.abs(e.clientX - c.startX) > 6) {
      c.moved = true;
      stage.current!.setPointerCapture(e.pointerId);
      setDrag(true);
    }
    if (!c.moved) return;
    c.v = (e.clientX - c.x) / spacing();
    c.x = e.clientX;
    c.pos = c.startPos + (e.clientX - c.startX) / spacing();
  };
  const up = () => {
    const c = s.current;
    if (!c.down) return;
    c.down = false;
    setDrag(false);
    if (c.moved) {
      const fling = Math.max(-1, Math.min(1, c.v * 5));
      c.target = Math.round(c.pos + fling);
    }
  };
  const press = (i: number) => {
    if (s.current.moved) return;
    if (i === front) setZoom(true);
    else goTo(i);
  };

  return (
    <section className="page hall">
      <h2>قاعة الشهادات</h2>
      <div className={`stage${drag ? ' dragging' : ''}`} ref={stage} dir="ltr" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>
        {certificates.map((c, i) => (
          <button key={c.title} ref={(el) => { items.current[i] = el; }} className="cert" aria-label={c.title} onClick={() => press(i)}>
            <img src={c.img} alt={c.title} draggable={false} />
          </button>
        ))}
      </div>
      <p className="cert-title" key={front} aria-live="polite">{certificates[front].title}</p>
      <p className="hint">
        <svg viewBox="0 0 64 24" aria-hidden="true"><path d="M14 5 4 12l10 7M4 12h56M50 5l10 7-10 7" /></svg>
        اسحب للف
      </p>
      <div className="dots">
        {certificates.map((c, i) => <button key={c.title} className={i === front ? 'on' : ''} onClick={() => goTo(i)} aria-label={c.title} />)}
      </div>
      {zoom && (
        <div className="zoom" role="dialog" onClick={() => setZoom(false)}>
          <img src={certificates[front].img} alt={certificates[front].title} />
          <button className="gold" autoFocus>إغلاق</button>
        </div>
      )}
    </section>
  );
}
