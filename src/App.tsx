import { useEffect, useState, type CSSProperties } from 'react';
import { achievements } from './data';
import Sky from './Sky';
import Lanyard from './Lanyard';
import Certificates from './Certificates';
import Contact from './Contact';
import Experience from './Experience';
import { tilt, untilt } from './tilt';

const PAGES = { home: 'الرئيسية', ach: 'الإنجازات', exp: 'الخبرات', cert: 'الشهادات', contact: 'تواصل' };
type Page = keyof typeof PAGES;

function Home({ go }: { go: (p: Page) => void }) {
  return (
    <section className="page home">
      <div className="hero-text">
        <p className="kicker">ملف أعمال · الرياضات الإلكترونية</p>
        <h1>شهد بدر<br /><em>بابلغيث</em></h1>
        <p className="lead">لاعبة · مدربة · حكم</p>
        <p className="sub">جامعة أم القرى</p>
        <button className="gold" onClick={() => go('ach')}>عرض الإنجازات</button>
      </div>
      <Lanyard />
    </section>
  );
}

function Achievements({ go }: { go: (p: Page) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const a = open === null ? null : achievements[open];
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (zoom) setZoom(false);
      else setOpen(null);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [zoom]);
  return (
    <section className="page">
      <h2>الإنجازات</h2>
      <div className="cards">
        {achievements.map((c, i) => (
          <button key={c.title} className="card" style={{ animationDelay: `${i * 90}ms`, '--r': c.ratio } as CSSProperties} onClick={() => setOpen(i)} onPointerMove={tilt} onPointerLeave={untilt}>
            <img src={c.img} alt="" />
            <span className="card-title">{c.title}<em>{c.year}</em></span>
          </button>
        ))}
      </div>
      <button className="gold next" onClick={() => { go('exp'); window.scrollTo(0, 0); }}>الخبرات ←</button>
      {a && (
        <div className="detail" role="dialog" aria-label={a.title}>
          <button className="detail-img" onClick={() => setZoom(true)} aria-label="تكبير الصورة" style={{ '--r': a.ratio } as CSSProperties}>
            <img src={a.img} alt={a.title} />
          </button>
          <div className="detail-text">
            <span className="year">{a.year}</span>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            <dl>{a.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <button className="gold" autoFocus onClick={() => setOpen(null)}>رجوع</button>
          </div>
        </div>
      )}
      {a && zoom && (
        <div className="zoom" role="dialog" onClick={() => setZoom(false)}>
          <img src={a.img} alt={a.title} />
          <button className="gold">إغلاق</button>
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  return (
    <div className={`app on-${page}`}>
      <Sky />
      <nav>
        <strong>SB</strong>
        <div>
          {(Object.keys(PAGES) as Page[]).map((id) => <button key={id} className={id === page ? 'on' : ''} onClick={() => setPage(id)}>{PAGES[id]}</button>)}
        </div>
      </nav>
      <main key={page}>
        {page === 'home' && <Home go={setPage} />}
        {page === 'ach' && <Achievements go={setPage} />}
        {page === 'exp' && <Experience />}
        {page === 'cert' && <Certificates />}
        {page === 'contact' && <Contact />}
      </main>
    </div>
  );
}
