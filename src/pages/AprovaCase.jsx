import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Github, Moon, Sun } from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useI18n } from '../i18n';
import './AprovaCase.css';

const LIVE = 'https://rlampago22.github.io/aprovaai/';
const REPO = 'https://github.com/rlampago22/aprovaai';
const SCREENS = ['hoje', 'praticar', 'edital', 'topico', 'simulado', 'cronograma'];
const STACK = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vitest', 'GitHub Pages'];
// This page is served from /projetos/aprovaai/, two folders below the portfolio's root.
const ROOT = '../../';
const shot = name => `${ROOT}assets/projects/aprovaai/${name}.webp`;

function ThemeToggle({ t }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#141216' : '#f6f5f7');
    try { localStorage.setItem('portfolio-theme', next); } catch {}
    setTheme(next);
  }
  const label = theme === 'dark' ? t.controls.light : t.controls.dark;
  return <button className="icon-button theme-toggle" onClick={toggle} aria-label={label} title={label}>{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</button>;
}

// A phone that shows one real screen of the app at a time; the tabs below switch screens.
function ScreenPhone({ t }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);
  const name = SCREENS[active];
  const info = t.aprovaai.screens[name];

  useEffect(() => { SCREENS.forEach(screen => { const img = new Image(); img.src = shot(screen); }); }, []);

  function onKeyDown(event) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + SCREENS.length) % SCREENS.length;
    setActive(next);
    tabsRef.current[next]?.focus();
  }

  return <figure className="aprova-phone-wrap">
    <div className="aprova-phone">
      <div className="aprova-phone__screen" id="aprova-screen" role="tabpanel" aria-label={info.tab}>
        {SCREENS.map((screen, index) => <img key={screen} src={shot(screen)} alt={index === active ? t.aprovaai.screenAlt(t.aprovaai.screens[screen].tab) : ''} aria-hidden={index !== active} data-active={index === active || undefined} width="390" height="844" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />)}
      </div>
    </div>
    <div className="aprova-tabs" role="tablist" aria-label={t.aprovaai.screensAria} onKeyDown={onKeyDown}>
      {SCREENS.map((screen, index) => <button key={screen} ref={node => { tabsRef.current[index] = node; }} role="tab" aria-selected={index === active} aria-controls="aprova-screen" tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)}>{t.aprovaai.screens[screen].tab}</button>)}
    </div>
    <figcaption aria-live="polite">{info.caption}</figcaption>
  </figure>;
}

export default function AprovaCase() {
  const { t, lang } = useI18n();
  const a = t.aprovaai;
  // Back links keep the language, so the portfolio opens the way the visitor is reading.
  const home = `${ROOT}?lang=${lang}`;

  return <>
    <a className="skip-link" href="#conteudo">{t.common.skip}</a>
    <header className="site-header aprova-header">
      <a href={home} className="brand" aria-label={a.brandHome}><span className="brand-symbol">m.</span><span>marcus querol<span className="brand-dot">.</span></span></a>
      <div className="header-controls"><LanguageSwitcher /><ThemeToggle t={t} /></div>
    </header>

    <main id="conteudo" className="aprova-page">
      <section className="aprova-hero section-wrap" aria-labelledby="aprova-title">
        <div className="aprova-hero__copy">
          <a className="aprova-back" href={`${home}#projetos`}><ArrowLeft size={15} /> {a.back}</a>
          <span className="section-label">{a.label}</span>
          <h1 id="aprova-title">{a.title}<span className="aprova-accent">.</span></h1>
          <p className="aprova-tagline">{a.tagline}</p>
          <p className="aprova-lead">{a.lead}</p>
          <div className="aprova-actions">
            <a className="button primary aprova-open" href={LIVE} target="_blank" rel="noreferrer">{a.open} <ArrowUpRight size={17} /></a>
            <a className="button aprova-code" href={REPO} target="_blank" rel="noreferrer"><Github size={17} /> {a.code}</a>
          </div>
          <p className="aprova-live"><span aria-hidden="true" /> {a.live}</p>
          <dl className="aprova-stats">{a.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
        </div>
        <ScreenPhone t={t} />
      </section>

      <section className="aprova-cycle section-wrap" aria-labelledby="aprova-cycle-title">
        <span className="section-label">{a.cycle.label}</span>
        <h2 id="aprova-cycle-title">{a.cycle.title}<span className="aprova-accent">.</span></h2>
        <ol>{a.cycle.steps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>

      <section className="aprova-build section-wrap" aria-labelledby="aprova-build-title">
        <span className="section-label">{a.build.label}</span>
        <h2 id="aprova-build-title">{a.build.title}<span className="aprova-accent">.</span></h2>
        <div className="aprova-build__grid">{a.build.items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        <div className="aprova-stack"><span>{a.build.stack}</span><div className="tags">{STACK.map(tag => <span key={tag}>{tag}</span>)}</div></div>
        <p className="aprova-authorship">{a.authorship}</p>
        <aside className="aprova-next"><span className="section-label">{a.next.label}</span><p>{a.next.text}</p></aside>
      </section>

      <section className="aprova-cta section-wrap" aria-labelledby="aprova-cta-title">
        <h2 id="aprova-cta-title">{a.cta.title}</h2>
        <p>{a.cta.text}</p>
        <div className="aprova-actions">
          <a className="button primary aprova-open" href={LIVE} target="_blank" rel="noreferrer">{a.open} <ArrowUpRight size={17} /></a>
          <a className="button aprova-code" href={`${home}#projetos`}><ArrowLeft size={17} /> {a.back}</a>
        </div>
      </section>
    </main>

    <footer className="site-footer"><a className="brand" href={home}><span className="brand-symbol">m.</span><span>{t.footer.tagline}</span></a><span>© {new Date().getFullYear()} Marcus Querol</span></footer>
  </>;
}
