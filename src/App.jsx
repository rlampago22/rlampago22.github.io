import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, ArrowDown, ArrowRight, Github, Instagram, Mail, MessageCircle, Copy, Check, X, Menu, Pause, Play, MapPin, Terminal, Code2, ExternalLink, Sparkles, Plus, Minus, Sun, Moon } from 'lucide-react';
import DecryptedText from './components/DecryptedText';
import Folder from './components/Folder';
import InteractiveAvatar from './components/InteractiveAvatar';
import KineticTitle from './components/KineticTitle';
import SubchefeDemo from './components/SubchefeDemo';
import Interests from './components/Interests';
import AboutIntro from './components/AboutIntro';
import Journey from './components/Journey';
import Toolbox from './components/Toolbox';
import Landings from './components/Landings';
import Reels from './components/Reels';
import Intro, { shouldShowIntro } from './components/Intro';
import AmbientBackground from './components/AmbientBackground';
import LanguageSwitcher from './components/LanguageSwitcher';
import { email, github, instagram, orcid, lattes } from './data';
import { useI18n, terminalAliases } from './i18n';

const asset = (name) => globalThis.__PORTFOLIO_ASSETS__?.[name] || `${import.meta.env.BASE_URL}assets/${name}`;
// The first code line is a comment and the role/description are translated (lab.models in src/i18n).
const models = [
  { id: 'openai', name: 'ChatGPT / Codex', color: '#76aa98', code: ['const task = context.nextStep;', 'const change = implement(task);', 'review(change);', 'exportContext({ decisions, nextSteps });'] },
  { id: 'claude', name: 'Claude', color: '#c18b72', code: ['read(project_requirements)', 'review(architecture)', 'validate(test_scenarios)', 'handoff(decisions, open_questions)'] },
  { id: 'gemini', name: 'Gemini', color: '#91a6d4', code: ['context = load("handoff.md")', 'explore(context.references)', 'document(context.findings)', 'continue_from(context.next_step)'] },
];

// Shortcuts to Marcus's profiles, shown at the bottom of the hero.
const socials = [
  { label: 'GitHub', href: github, icon: Github },
  { label: 'Instagram', href: instagram, icon: Instagram },
  { label: 'lattes', href: lattes, text: 'Lattes' },
  { label: 'ORCID', href: orcid, text: 'ORCID' },
  { label: 'email', href: `mailto:${email}`, icon: Mail },
  { label: 'WhatsApp', href: 'https://wa.me/5553999357192', icon: MessageCircle },
];

function Logo({ name, ...props }) { return <img src={asset(`${name}.svg`)} alt="" data-logo={name} {...props} />; }
function SectionLabel({ children }) { return <span className="section-label">{children}</span>; }

function useMediaQuery(queryString) {
  const [reduced, setReduced] = useState(() => window.matchMedia(queryString).matches);
  useEffect(() => {
    const query = window.matchMedia(queryString);
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [queryString]);
  return reduced;
}

function ProjectDialog({ project, onClose }) {
  const { t } = useI18n();
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project) return;
    dialog.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = oldOverflow; if (dialog.open) dialog.close(); };
  }, [project]);
  return <dialog ref={dialogRef} className="project-dialog" onCancel={onClose} onClick={event => { if (event.target === dialogRef.current) onClose(); }} aria-labelledby="dialog-title">
    {project && <>
      <button className="icon-button dialog-close" onClick={onClose} aria-label={t.projects.close}><X size={21} /></button>
      <SectionLabel>{project.label}</SectionLabel>
      <h2 id="dialog-title">{project.title}</h2>
      <p className="dialog-intro">{project.short}</p>
      <p>{project.detail}</p>
      <div className="project-flow">{project.flow.map((item, index) => <span key={item}>{index > 0 && <ArrowRight size={16} />}<b>{item}</b></span>)}</div>
      <div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      {project.demo && <a className="button primary" href={project.demo} onClick={onClose}><Play size={17} /> {t.projects.tryDemo} <ArrowRight size={17} /></a>}
      {project.repositories ? <div className="dialog-repositories">{project.repositories.map(repo => <a key={repo.url} className="button primary" href={repo.url} target="_blank" rel="noreferrer">{repo.icon === 'link' ? <ExternalLink size={17} /> : <Github size={17} />} {repo.name} <ArrowUpRight size={17} /></a>)}</div> : project.repository !== null && <a className="button primary" href={project.repository || `${github}/${project.id}`} target="_blank" rel="noreferrer"><Github size={17} /> {t.projects.repository} <ArrowUpRight size={17} /></a>}
    </>}
  </dialog>;
}

function Playground({ paused }) {
  const { t } = useI18n();
  const [activeModel, setActiveModel] = useState(0);
  const [handoffs, setHandoffs] = useState(0);
  const current = { ...models[activeModel], ...t.lab.models[models[activeModel].id] };
  const lines = [current.comment, ...current.code];
  function handoff() { setActiveModel(index => (index + 1) % models.length); setHandoffs(count => count + 1); }
  return <section className="playground section-wrap" id="laboratorio" aria-labelledby="lab-title">
    <div className="lab-intro">
      <SectionLabel>{t.lab.label}</SectionLabel>
      <h2 id="lab-title">{t.lab.title[0]}<br /> <span>{t.lab.title[1]}</span></h2>
      <p>{t.lab.lead}</p>
      <div className="lab-note"><span className="tiny-dot" /> {t.lab.note}</div>
      <button className="text-link" onClick={handoff}>{t.lab.simulate} <ArrowRight size={17} /></button>
    </div>
    <div className="code-window">
      <div className="window-top"><span className="traffic-lights"><i /><i /><i /></span><span>contexto / workspace</span><Code2 size={15} /></div>
      <div className="model-switcher" aria-label={t.lab.choose}>{models.map((model, index) => <button key={model.id} className={index === activeModel ? 'selected' : ''} onClick={() => setActiveModel(index)} aria-pressed={index === activeModel}><Logo name={model.id} /><span>{model.name}</span></button>)}</div>
      <div className="code-content" aria-live="polite">
        <div className="code-file"><span style={{ background: current.color }} />{current.role}<span className="demo-tag">DEMO</span></div>
        <div className="code-lines">{lines.map((line, index) => <div key={`${current.id}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><code>{index === 4 ? <DecryptedText text={line} animateOn="view" speed={25} maxIterations={8} pauseMotion={paused} /> : line}</code></div>)}</div>
        <p className="code-caption">{current.description}</p>
      </div>
      <div className="code-status"><span><span className="tiny-dot" /> {handoffs ? t.lab.transferred : t.lab.ready}</span><span>handoff.md <Check size={13} /></span></div>
    </div>
  </section>;
}

function Paper({ paper }) {
  const { t } = useI18n();
  return <article className="paper"><div className="paper-meta"><span>{paper.label}</span><small>{paper.role}</small></div><div className="paper-title"><h3>{paper.url ? <a href={paper.url} target="_blank" rel="noreferrer">{paper.title}</a> : paper.title}</h3><span>{paper.topic}</span></div>{paper.url ? <a className="paper-link" href={paper.url} target="_blank" rel="noreferrer" aria-label={t.research.read(paper.title)}><ArrowUpRight size={23} /></a> : <span className="paper-publisher">{paper.kind || t.research.abstract}</span>}</article>;
}

// The featured papers (`featured` in src/data.js) stay visible; the rest open with the button.
function Publications() {
  const { t, content: { papers } } = useI18n();
  const [open, setOpen] = useState(false);
  const venues = [...new Set(papers.map(paper => paper.label.split(' · ')[0]))];
  const featured = papers.filter(paper => paper.featured);
  const others = papers.filter(paper => !paper.featured);
  return <div className="publications">
    <button className="publications-toggle" aria-expanded={open} aria-controls="paper-list" onClick={() => setOpen(value => !value)}>
      <span className="publications-count"><b>{String(papers.length).padStart(2, '0')}</b> {t.research.count}</span>
      <span className="publications-venues">{venues.map(venue => <i key={venue}>{venue}</i>)}</span>
      <span className="publications-action">{open ? t.research.collapse : t.research.expand} {open ? <Minus size={16} /> : <Plus size={16} />}</span>
    </button>
    {featured.length > 0 && <div className="paper-list paper-list--featured">{featured.map(paper => <Paper key={paper.title} paper={paper} />)}</div>}
    <AnimatePresence initial={false}>{open && <motion.div id="paper-list" className={featured.length ? 'paper-list paper-list--more' : 'paper-list'} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }} style={{ overflow: 'hidden' }}>
      {others.map(paper => <Paper key={paper.title} paper={paper} />)}
    </motion.div>}</AnimatePresence>
  </div>;
}

// History keeps command ids, not text, so the whole log follows a language switch.
function MiniTerminal() {
  const { t, content: { projects } } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([{ command: 'hello', id: 'hello' }]);
  const outputRef = useRef(null);
  useEffect(() => { if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight; }, [history]);
  const names = t.terminal.names;
  const responses = {
    hello: t.terminal.hello,
    help: t.terminal.help(Object.entries(names).filter(([id]) => id !== 'help').map(([, name]) => name)),
    whoami: t.terminal.whoami,
    projects: projects.map(project => `${project.title} → ${project.repositories ? project.repositories.map(repo => repo.url).join(' · ') : project.repository === null ? t.terminal.local : project.repository || `${github}/${project.id}`}`).join('\n'),
    research: t.terminal.research,
    ai: t.terminal.ai,
    stack: 'Python · TypeScript · JavaScript · Kotlin · SQL · Java\nReact Native · Expo · Streamlit · Playwright · pytest · Git',
    contact: `${email}\n${github}\nInstagram: @marcusqueroll\nWhatsApp: +55 (53) 99935-7192`,
  };
  function run(value) {
    const typed = value.trim();
    if (!typed) return;
    setInput('');
    const id = terminalAliases[typed.toLowerCase()];
    if (id === 'clear') { setHistory([]); return; }
    setHistory(items => [...items.slice(-11), id ? { command: typed, id } : { command: typed, missing: true }]);
  }
  return <div className={`mini-terminal ${expanded ? 'expanded' : ''}`}>
    <button className="terminal-toggle" aria-expanded={expanded} aria-controls="terminal-panel" onClick={() => setExpanded(value => !value)}><span><Terminal size={18} /> {t.terminal.toggle}</span>{expanded ? <Minus size={18} /> : <Plus size={18} />}</button>
    {expanded && <div id="terminal-panel"><div className="terminal-output" ref={outputRef} role="log" aria-live="polite">{history.map((item, index) => <div key={index}><b>marcus@portfolio ~ $ {item.command}</b><p>{item.missing ? t.terminal.notFound(item.command) : responses[item.id]}</p></div>)}</div><form onSubmit={event => { event.preventDefault(); run(input); }}><label htmlFor="terminal-input">$</label><input autoComplete="off" spellCheck="false" id="terminal-input" aria-label={t.terminal.input} value={input} onChange={event => setInput(event.target.value)} placeholder={t.terminal.placeholder} /><button aria-label={t.terminal.run}><ArrowRight size={18} /></button></form><div className="terminal-shortcuts">{['whoami', 'projects', 'stack', 'contact'].map(id => <button key={id} onClick={() => run(names[id])}>{names[id]}</button>)}</div></div>}
  </div>;
}

export default function App() {
  const { t, lang, content: { projects } } = useI18n();
  const compactFolders = useMediaQuery('(max-width: 600px)');
  const [motionPaused, setMotionPaused] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [introActive, setIntroActive] = useState(shouldShowIntro);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const paused = motionPaused;
  const copyTimeout = useRef(null);
  useEffect(() => () => clearTimeout(copyTimeout.current), []);
  useEffect(() => { document.documentElement.dataset.motion = paused ? 'paused' : 'running'; }, [paused]);
  // A layout effect, so the attribute is in place before children (the animated background) read the theme's colors.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#141216' : '#f6f5f7');
  }, [theme]);
  // Until the visitor picks a theme, the page follows the system setting.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = event => { try { if (localStorage.getItem('portfolio-theme')) return; } catch {} setTheme(event.matches ? 'dark' : 'light'); };
    query.addEventListener('change', follow);
    return () => query.removeEventListener('change', follow);
  }, []);
  // The AI logos around the portrait shy away from the cursor and grow a little as it gets close.
  useEffect(() => {
    const hero = document.querySelector('.hero');
    const badges = [...document.querySelectorAll('.orbit')];
    const offsets = new Map(badges.map(badge => [badge, { x: 0, y: 0 }]));
    const reset = () => badges.forEach(badge => { offsets.set(badge, { x: 0, y: 0 }); badge.style.translate = ''; badge.style.scale = ''; delete badge.dataset.near; });
    if (paused || !hero) { reset(); return undefined; }
    const radius = 170;
    const move = event => {
      if (event.pointerType === 'touch') return;
      badges.forEach(badge => {
        const box = badge.getBoundingClientRect();
        const offset = offsets.get(badge);
        const dx = event.clientX - (box.left + box.width / 2 - offset.x);
        const dy = event.clientY - (box.top + box.height / 2 - offset.y);
        const distance = Math.hypot(dx, dy) || 1;
        const pull = Math.max(0, 1 - distance / radius);
        const next = { x: (-dx / distance) * 26 * pull, y: (-dy / distance) * 26 * pull };
        offsets.set(badge, next);
        badge.style.translate = `${next.x.toFixed(1)}px ${next.y.toFixed(1)}px`;
        badge.style.scale = (1 + 0.16 * pull).toFixed(3);
        if (pull > 0.35) badge.dataset.near = ''; else delete badge.dataset.near;
      });
    };
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    return () => { hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', reset); reset(); };
  }, [paused]);
  useEffect(() => { try { localStorage.removeItem('portfolio-motion'); } catch {} }, []);
  function toggleMotion() { setMotionPaused(value => !value); }
  function toggleTheme(event) {
    const next = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', next); } catch {}
    const apply = () => flushSync(() => setTheme(next));
    if (!document.startViewTransition || paused) { apply(); return; }
    // The new theme spreads out from the button as a growing circle.
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopyStatus('copied'); }
    catch { setCopyStatus('fallback'); }
    clearTimeout(copyTimeout.current); copyTimeout.current = setTimeout(() => setCopyStatus(''), 5000);
  }
  return <MotionConfig reducedMotion={paused ? 'always' : 'never'}><AnimatePresence>{introActive && <Intro key="intro" onDone={() => setIntroActive(false)} />}</AnimatePresence><AmbientBackground paused={paused} theme={theme} /><div className="site-shell">
    <a className="skip-link" href="#conteudo">{t.common.skip}</a>
    <header className="site-header">
      <a href="#inicio" className="brand" aria-label={t.common.brandHome}><span className="brand-symbol">m.</span><span>marcus querol<span className="brand-dot">.</span></span></a>
      <nav className={mobileMenu ? 'navigation is-open' : 'navigation'} aria-label={t.nav.label}>
        {/* Lab and videos are "extra" links: the mobile menu always has them, the desktop bar only when it has room (see .nav-extra). */}
        {[[t.nav.about, 'sobre'], [t.nav.projects, 'projetos'], [t.nav.demo, 'subchefe'], [t.nav.lab, 'laboratorio', true], [t.nav.videos, 'videos', true], [t.nav.journey, 'trajetoria'], [t.nav.interests, 'interesses'], [t.nav.research, 'pesquisa']].map(([title, id, extra]) => <a href={`#${id}`} key={id} className={extra ? 'nav-extra' : undefined} onClick={() => setMobileMenu(false)}>{title}</a>)}
        <a className="nav-contact" href="#contato" onClick={() => setMobileMenu(false)}>{t.nav.contact} <ArrowUpRight size={15} /></a>
      </nav>
      <div className="header-controls"><LanguageSwitcher /><button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? t.controls.light : t.controls.dark} title={theme === 'dark' ? t.controls.light : t.controls.dark}>{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</button><button className="icon-button motion-toggle" onClick={toggleMotion} aria-label={motionPaused ? t.controls.play : t.controls.pause} aria-pressed={motionPaused} title={motionPaused ? t.controls.play : t.controls.pause}>{paused ? <Play size={15} /> : <Pause size={15} />}</button><button className="icon-button mobile-menu" onClick={() => setMobileMenu(value => !value)} aria-label={mobileMenu ? t.controls.closeMenu : t.controls.openMenu} aria-expanded={mobileMenu}>{mobileMenu ? <X size={21} /> : <Menu size={21} />}</button></div>
    </header>
    <main id="conteudo">
      <section id="inicio" className="hero" aria-labelledby="hero-title">
        <div className="hero-topline"><span className="hero-greeting">{t.hero.greeting} <span>↘</span></span><span className="availability"><span className="tiny-dot" /> {t.hero.availability}</span></div>
        <h1 id="hero-title"><KineticTitle text="Marcus Querol" paused={paused} /></h1>
        <div className="hero-scene">
          <div className="hero-description"><div className="small-rule" /><p>{t.hero.lead[0]}<br /> {t.hero.lead[1]} <em>{t.hero.lead[2]}</em></p><span>{t.hero.role[0]}<br /> {t.hero.role[1]}</span></div>
          <InteractiveAvatar src={asset('marcus-3d.webp')} eyes={{ left: { eye: asset('eyes/eye-left.webp'), iris: asset('eyes/iris-left.webp') }, right: { eye: asset('eyes/eye-right.webp'), iris: asset('eyes/iris-right.webp') } }} paused={paused || introActive} onRequestMotion={() => setMotionPaused(false)} alt={t.hero.avatarAlt} />
          <div className="orbit orbit-openai" aria-hidden="true"><Logo name="openai" /><span>ChatGPT</span></div>
          <div className="orbit orbit-claude" aria-hidden="true"><Logo name="claude" /><span>Claude</span></div>
          <div className="orbit orbit-gemini" aria-hidden="true"><Logo name="gemini" /><span>Gemini</span></div>
          <div className="hero-note"><span className="note-mark">*</span><p>{t.hero.note[0]}<br /> {t.hero.note[1]}<br /> {t.hero.note[2]}</p><a href="#sobre">{t.hero.noteLink} <ArrowUpRight size={15} /></a></div>
          <span className="code-fragment fragment-one" aria-hidden="true">&lt;ideia /&gt;</span><span className="code-fragment fragment-two" aria-hidden="true">context.connect()</span>
        </div>
        <div className="hero-bottom"><div className="hero-location"><MapPin size={15} /><span>{t.hero.location}</span></div><a className="button primary" href="#projetos">{t.hero.explore} <ArrowDown size={17} /></a><nav className="hero-github hero-socials" aria-label={t.common.mySocials}>{socials.map(item => { const label = t.common[item.label] || item.label; return <a key={item.label} href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" aria-label={label} title={label} className={item.icon ? 'hero-social hero-social--icon' : 'hero-social'}>{item.icon ? <item.icon size={15} aria-hidden="true" /> : item.text}</a>; })}</nav></div>
        <div className="expertise-strip">{t.hero.strip.map((item, index) => <Fragment key={item}>{index > 0 && <i>✳</i>}<span>{item}</span></Fragment>)}</div>
      </section>

      <AboutIntro paused={paused} asset={asset} theme={theme} />

      <section id="projetos" className="projects-section section-wrap" aria-labelledby="projects-title">
        <div className="section-heading"><div><SectionLabel>{t.projects.label}</SectionLabel><h2 id="projects-title"><DecryptedText key={lang} text={t.projects.title} animateOn="view" speed={35} maxIterations={12} pauseMotion={paused} encryptedClassName="scrambled" /></h2></div><p>{t.projects.lead}<br /> <span>{t.projects.sub}</span></p></div>
        <div className="projects-toolbar"><span className="projects-count"><b>{String(projects.length).padStart(2, '0')}</b> {t.projects.count}</span><span className="folder-hint">{t.projects.hint} <ArrowDown size={14} /></span></div>
        <div className="project-grid">{projects.map(project => <article className={`project-card project-card--${project.id}${project.featured ? ' project-card--featured' : ''}${project.wide ? ' project-card--wide' : ''}`} key={project.id}>
          {project.image ? <figure className="project-figure"><img src={asset(project.image)} alt={project.imageAlt} width="1400" height="862" loading="lazy" /><figcaption>{project.highlights.map(item => <span key={item}>{item}</span>)}</figcaption></figure> : <div className="project-folder-stage" style={{ '--folder-tint': project.color }}><Folder layout={compactFolders ? 'stack' : 'spread'} label={project.label} color={project.color} theme="light" size={0.94} items={[{ title: project.flow[0], description: t.projects.start }, { title: project.flow[1], description: project.short }, { title: project.flow[2], description: project.stack.join(' · ') }]} draggable={false} zoomOnClick={true} intro={false} pauseMotion={paused} /></div>}
          <div className="project-category">{project.label}<span className="project-dot" /></div><h3>{project.title}</h3><p>{project.description}</p>{!project.image && project.highlights && <ul className="project-highlights" style={{ '--highlight-tint': project.color }}>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>}<div className="tags">{project.stack.slice(0, 2).map(tag => <span key={tag}>{tag}</span>)}</div>{project.page
            ? <a className="project-details project-details--page" href={`${import.meta.env.BASE_URL}${project.page}?lang=${lang}`}>{t.projects.caseStudy} <ArrowUpRight size={17} /></a>
            : <button className="project-details" onClick={() => setSelectedProject(project)} aria-label={t.projects.detailsAria(project.title)}>{t.projects.details} <ArrowUpRight size={17} /></button>}
        </article>)}</div>
        <a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer" className="all-projects"><Github size={17} /> {t.projects.more} <ArrowUpRight size={15} /></a>
      </section>

      <Landings asset={asset} />
      <SubchefeDemo />
      <Playground paused={paused} />
      <Reels asset={asset} paused={paused || introActive} />

      <Journey />
      <Toolbox asset={asset} />

      <Interests asset={asset} paused={paused} />

      <section id="pesquisa" className="research-section section-wrap" aria-labelledby="research-title"><div className="section-heading"><div><SectionLabel>{t.research.label}</SectionLabel><h2 id="research-title">{t.research.title}</h2></div><p>{t.research.lead}<br /> {t.research.sub}</p></div><Publications /><div className="talk-note"><Sparkles size={18} /><p>{t.research.talk[0]} <strong>{t.research.talk[1]}</strong>{t.research.talk[2]}</p></div><MiniTerminal /></section>

      <section id="contato" className="contact-section section-wrap" aria-labelledby="contact-title"><div className="contact-copy"><SectionLabel>{t.contact.label}</SectionLabel><h2 id="contact-title">{t.contact.title[0]}<br /> {t.contact.title[1]} <em>{t.contact.title[2]}</em><ArrowUpRight /></h2><p>{t.contact.lead}</p><div className="contact-links"><a href={`mailto:${email}`}>{email} <ArrowUpRight size={18} /></a><button className="icon-button" onClick={copyEmail} aria-label={t.contact.copy}>{copyStatus === 'copied' ? <Check size={17} /> : <Copy size={17} />}</button></div><span className="copy-status" role="status">{copyStatus === 'copied' ? t.contact.copied : copyStatus === 'fallback' ? t.contact.copyFallback(email) : ''}</span><div className="contact-socials"><a className="text-link" href={github} target="_blank" rel="noreferrer"><Github size={17} /> @rlampago22 <ArrowUpRight size={15} /></a><a className="text-link" href={instagram} target="_blank" rel="noreferrer"><Instagram size={17} /> @marcusqueroll <ArrowUpRight size={15} /></a><a className="text-link" href={lattes} target="_blank" rel="noreferrer">{t.common.lattes} <ArrowUpRight size={15} /></a><a className="text-link" href={orcid} target="_blank" rel="noreferrer">ORCID <ArrowUpRight size={15} /></a></div></div><form className="contact-form" onSubmit={event => { event.preventDefault(); const text = encodeURIComponent(t.contact.whatsapp(contactName.trim(), contactMessage.trim())); window.open(`https://wa.me/5553999357192?text=${text}`, '_blank', 'noopener,noreferrer'); }}><label htmlFor="contact-name">{t.contact.name}</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder={t.contact.namePlaceholder} value={contactName} onChange={event => setContactName(event.target.value)} /><label htmlFor="contact-message">{t.contact.message}</label><textarea id="contact-message" name="message" required rows={3} maxLength={2000} placeholder={t.contact.messagePlaceholder} value={contactMessage} onChange={event => setContactMessage(event.target.value)} /><button className="button primary" type="submit">{t.contact.send} <ArrowUpRight size={17} /></button><span>{t.contact.review}</span></form></section>
    </main>
    <footer className="site-footer"><a className="brand" href="#inicio"><span className="brand-symbol">m.</span><span>{t.footer.tagline}</span></a><span>© {new Date().getFullYear()} Marcus Querol</span><a href="#inicio">{t.footer.top} <ArrowUpRight size={15} /></a></footer>
    <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
  </div></MotionConfig>;
}





