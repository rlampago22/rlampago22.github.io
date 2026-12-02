import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, RotateCcw, ShieldCheck, Smartphone, Play, Check, ChartNoAxesCombined } from 'lucide-react';
import './SubchefeDemo.css';
import { useI18n } from '../i18n';

const screens = ['/', '/checkin', '/progresso'];
const demoUrl = `${import.meta.env.BASE_URL}demos/subchefe/index.html`;
// The app is laid out for phones, so the frame renders it at a common phone width and scales it to fit.
const phoneWidth = 390;

export default function SubchefeDemo() {
  const { t } = useI18n();
  const s = t.subchefe;
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [selectedScreen, setSelectedScreen] = useState('/');
  const frameRef = useRef(null);
  const screenRef = useRef(null);
  const isLocalFile = window.location.protocol === 'file:';
  useEffect(() => {
    const receive = event => {
      if (event.source !== frameRef.current?.contentWindow || event.origin !== window.location.origin) return;
      if (event.data?.type === 'subchefe-demo:ready') setReady(true);
      if (event.data?.type === 'subchefe-demo:route' && typeof event.data.route === 'string') {
        const route = event.data.route.replace(/^\/demos\/subchefe/, '') || '/';
        setSelectedScreen(route);
      }
    };
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, []);
  useEffect(() => {
    const screen = screenRef.current;
    const observer = new ResizeObserver(() => screen.style.setProperty('--demo-scale', screen.clientWidth / phoneWidth));
    observer.observe(screen);
    return () => observer.disconnect();
  }, []);
  function navigate(route) {
    setSelectedScreen(route);
    frameRef.current?.contentWindow?.postMessage({ type: 'subchefe-demo:navigate', route }, window.location.origin);
  }
  function reset() { setReady(false); setSelectedScreen('/'); setGeneration(value => value + 1); }
  return <section id="subchefe" className="subchefe-section section-wrap" aria-labelledby="subchefe-title">
    <div className="subchefe-copy">
      <span className="section-label">{s.label}</span>
      <span className="subchefe-project-badge"><Smartphone size={13} /> {s.badge}</span>
      <h2 id="subchefe-title">{s.title[0]} <span>{s.title[1]}</span><br /> {s.title[2]}</h2>
      <p>{s.lead}</p>
      <ul className="subchefe-features">
        <li><Check size={15} /><span>{s.features[0]}</span></li>
        <li><ChartNoAxesCombined size={15} /><span>{s.features[1]}</span></li>
        <li><ShieldCheck size={15} /><span>{s.features[2]}</span></li>
      </ul>
      <div className="subchefe-stack">{['React Native', 'Expo', 'TypeScript', 'Kotlin'].map(item => <span key={item}>{item}</span>)}</div>
      <p className="subchefe-authorship">{s.authorship}</p>
      <div className="subchefe-demo-notice"><span className="tiny-dot" /><p><strong>{s.noticeStrong}</strong> {s.notice}</p></div>
    </div>
    <div className="subchefe-demo-area">
      <div className="demo-screen-tabs" aria-label={s.screensAria}>{screens.map((route, index) => <button key={route} disabled={!ready} aria-pressed={selectedScreen === route} onClick={() => navigate(route)}>{s.screens[index]}</button>)}</div>
      <div className="demo-phone"><div className="demo-phone-top"><span>Subchefe</span><span>DEMO</span></div><div className="demo-phone-screen" ref={screenRef}>
        {!started ? <div className="demo-launch"><span className="demo-app-icon">S<span>↗</span></span><h3>{s.launchTitle[0]}<br />{s.launchTitle[1]}</h3><p>{s.launchText}</p>{isLocalFile ? <p className="demo-file-notice">{s.fileNotice}</p> : <button className="button primary" onClick={() => setStarted(true)}><Play size={15} /> {s.start} <ArrowRight size={15} /></button>}<span className="demo-local-label"><ShieldCheck size={13} /> {s.noAccount}</span></div> : <><iframe ref={frameRef} key={generation} src={demoUrl} title={s.frameTitle} sandbox="allow-scripts allow-same-origin allow-modals" loading="lazy" /><span className={`demo-loading ${ready ? 'is-ready' : ''}`} role="status">{ready ? s.ready : s.loading}</span></>}
      </div><div className="demo-phone-bottom" /></div>
      <div className="demo-bottom-controls"><span>{s.footer}</span>{started ? <button onClick={reset}><RotateCcw size={13} /> {s.reset}</button> : <span><Smartphone size={13} /> {s.touch}</span>}</div>
      {!isLocalFile && <a className="demo-fullscreen" href={demoUrl} target="_blank" rel="noreferrer">{s.fullscreen} <ArrowUpRight size={14} /></a>}
    </div>
  </section>;
}
