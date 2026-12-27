import { contact, portrait } from './data';

const icons = {
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  whatsapp: 'M4 20l1.3-4A8.5 8.5 0 1 1 8 18.7zM9 8.5c0 4 3 6.8 6.5 7l1-1.8-2.3-1.1-.9 1c-1.5-.5-2.7-1.7-3.3-3.1l1-.9-1-2.3z',
  linkedin: 'M5 10v9M5 5.5v.1M10 19v-9M10 13.5c0-4.5 8-4.5 8 0V19',
};

export default function Contact() {
  return (
    <section className="page contact">
      <div className="contact-main">
        <h2>تواصل</h2>
        <p className="slogan">خلّينا نلعب في فريق واحد</p>
        <div className="hand">
          {contact.map((c, i) => (
            <a key={c.id} className={`flag ${c.id}`} href={c.href} {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} style={{ '--n': i - 1, animationDelay: `${0.25 + i * 0.12}s` } as React.CSSProperties}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[c.id]} /></svg>
              <b>{c.label}</b>
              <span dir="ltr">{c.value}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="ref" aria-label="بطاقة حكم">
        <i className="card-red" aria-hidden="true" />
        <i className="card-yellow" aria-hidden="true" />
        <div className="ref-card">
          <header>
            <b>حَكَم</b>
            <span>REFEREE</span>
          </header>
          <img src={portrait} alt="شهد بدر بابلغيث" />
          <h3>شهد بدر بابلغيث</h3>
          <p>FIFA · PUBG Mobile</p>
          <footer>
            <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 46h50a22 22 0 1 1-20 31c-6-9-12-13-30-13zM64 46h24v14H76M52 68a6 6 0 1 0 .1 0M30 32l-6-12M46 32V16M62 32l6-12" /></svg>
            <span>جامعة أم القرى</span>
          </footer>
        </div>
      </div>
    </section>
  );
}
