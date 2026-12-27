import { useEffect, useRef } from 'react';
import { portrait } from './data';

const LENGTH = 200;   // طول الشريط
const REST_Y = -150;  // نقطة التعليق فوق الصفحة

/** بطاقة معلقة بشريط بفيزياء حقيقية: تنزل، تتأرجح، وتنسحب باليد */
export default function Lanyard() {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const strap = useRef<SVGPathElement>(null);
  const shine = useRef<SVGPathElement>(null);
  const drag = useRef<{ dx: number; dy: number; x: number; y: number } | null>(null);
  const body = useRef({ x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0 });

  useEffect(() => {
    const b = body.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let start = 0, last = 0, raf = 0;
    const step = (now: number) => {
      const w = box.current!.clientWidth, ax = w / 2;
      if (!start) {
        start = last = now;
        b.x = ax + (still ? 0 : 46);
        b.y = (still ? REST_Y : -950) + LENGTH;
      }
      const t = Math.min(1, (now - start) / 1100);
      const ay = still ? REST_Y : -950 + (REST_Y + 950) * (1 - Math.pow(1 - t, 3));
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        const d = drag.current;
        if (d) {
          b.vx += ((d.x - b.x) / Math.max(h, 0.001)) * 0.05 - b.vx * 0.12;
          b.vy += ((d.y - b.y) / Math.max(h, 0.001)) * 0.05 - b.vy * 0.12;
        } else {
          const rx = b.x - ax, ry = b.y - ay, dist = Math.hypot(rx, ry) || 1;
          let fx = -b.vx * 0.9, fy = 2200 - b.vy * 0.9;
          if (dist > LENGTH) {
            const nx = rx / dist, ny = ry / dist;
            const f = (dist - LENGTH) * 260 + (b.vx * nx + b.vy * ny) * 14;
            fx -= f * nx; fy -= f * ny;
          }
          b.vx += fx * h; b.vy += fy * h;
        }
        b.x += b.vx * h; b.y += b.vy * h;
        const aim = Math.atan2(-(b.x - ax), Math.max(60, b.y - ay));
        b.vr += ((aim - b.rot) * 90 - b.vr * 7) * h;
        b.rot += b.vr * h;
      }
      const yaw = Math.max(-28, Math.min(28, b.vx * 0.05));
      card.current!.style.transform =
        `translate(${b.x}px, ${b.y}px) translateX(-50%) rotate(${b.rot}rad) perspective(1000px) rotateY(${yaw}deg)`;
      const slack = Math.max(0, LENGTH - Math.hypot(b.x - ax, b.y - ay));
      const path = `M ${ax} ${ay - 700} L ${ax} ${ay} Q ${(ax + b.x) / 2 + slack * 0.6} ${(ay + b.y) / 2} ${b.x} ${b.y + 6}`;
      strap.current!.setAttribute('d', path);
      shine.current!.setAttribute('d', path);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const point = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div className="lanyard" ref={box}>
      <svg aria-hidden="true">
        <path ref={strap} className="strap" />
        <path ref={shine} className="stitch" />
      </svg>
      <div
        className="idcard"
        ref={card}
        onPointerDown={(e) => {
          const p = point(e), b = body.current;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { dx: b.x - p.x, dy: b.y - p.y, x: b.x, y: b.y };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const p = point(e);
          d.x = p.x + d.dx; d.y = p.y + d.dy;
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <span className="clip" />
        <img src={portrait} alt="شهد بدر بابلغيث" draggable={false} />
        <b>شهد بدر بابلغيث</b>
        <small>PLAYER · COACH · REFEREE</small>
      </div>
    </div>
  );
}
