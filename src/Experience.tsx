import { useEffect, useState } from 'react';
import { achievements, certificates, roles } from './data';
import { tilt, untilt } from './tilt';

const art = {
  manage: 'M22 20h56v72H22zM38 12h24v14H38zM33 46l6 6 10-11M56 47h12M33 70l6 6 10-11M56 71h12',
  coach: 'M10 18h80v62H10zM50 18v62M50 37a12 12 0 1 0 .1 0M22 62l10 10M32 62 22 72M70 30l10 10M80 30 70 40M27 56c6-20 30-26 46-14l-9-1M73 42l-2-9',
  referee: 'M14 46h50a22 22 0 1 1-20 31c-6-9-12-13-30-13zM64 46h24v14H76M52 68a6 6 0 1 0 .1 0M30 32l-6-12M46 32V16M62 32l6-12',
  mobile: 'M8 28h84v46H8zM16 36h68v30H16zM30 45v12M24 51h12M66 47h.1M73 55h.1M50 20v-8M38 84h24',
};

const arabic = (n: number) => n.toLocaleString('ar-EG');

/** رقم يعدّ من الصفر */
function Count({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= to) return;
    const t = setTimeout(() => setN(n + 1), 130);
    return () => clearTimeout(t);
  }, [n, to]);
  return <b>{arabic(n)}</b>;
}

export default function Experience() {
  const [zoom, setZoom] = useState<{ img: string; title: string } | null>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  return (
    <section className="page exp">
      <header className="exp-head">
        <h2>الخبرات</h2>
        <ul>
          <li><Count to={roles.length} /><span>أدوار</span></li>
          <li><Count to={achievements.length} /><span>إنجازات</span></li>
          <li><Count to={certificates.length} /><span>شهادات</span></li>
        </ul>
      </header>
      <div className="squad">
        {roles.map((r, i) => (
          <article key={r.title} className={`shield ${r.icon}`} style={{ animationDelay: `${0.15 + i * 0.14}s` }} onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="shield-in">
              <span className="when">{r.year}</span>
              <svg viewBox="0 0 100 100" aria-hidden="true"><path d={art[r.icon]} pathLength={1} style={{ animationDelay: `${0.6 + i * 0.14}s` }} /></svg>
              <h3>{r.title}</h3>
              <ul>{r.skills.map((k) => <li key={k}>{k}</li>)}</ul>
              {r.cert && <button onClick={() => setZoom(r.cert)}>عرض الشهادة</button>}
            </div>
          </article>
        ))}
      </div>
      {zoom && (
        <div className="zoom" role="dialog" onClick={() => setZoom(null)}>
          <img src={zoom.img} alt={zoom.title} />
          <button className="gold" autoFocus>إغلاق</button>
        </div>
      )}
    </section>
  );
}
