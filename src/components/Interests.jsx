import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Music2, Fish, Trophy, Brain } from 'lucide-react';
import { spotifyProfile } from '../data';
import { useI18n } from '../i18n';
import './Interests.css';

const icons = { psicologia: Brain, pesca: Fish, esportes: Trophy, musica: Music2 };

function HobbyVideo({ src, poster, label, focus, paused }) {
  const { t } = useI18n();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  // Each time the hobby is opened the clip restarts; it only plays while on screen.
  useEffect(() => { if (videoRef.current) videoRef.current.currentTime = 0; }, [src]);
  useEffect(() => {
    const video = videoRef.current;
    if (paused || !visible) video.pause();
    else video.play().catch(() => setPlaying(false));
  }, [src, paused, visible]);

  function toggle() {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return <div className="hobby-video">
    <video ref={videoRef} src={src} poster={poster} style={focus ? { objectPosition: focus } : undefined} muted loop playsInline preload="none" aria-label={t.interests.video(label)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button className="hobby-video__toggle" onClick={toggle} aria-label={playing ? t.interests.pause : t.interests.play}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
  </div>;
}

export default function Interests({ asset, paused }) {
  const { t, content: { interests } } = useI18n();
  const [activeId, setActiveId] = useState('pesca');
  const active = interests.find(item => item.id === activeId);

  return <section id="interesses" className="interests-section section-wrap" aria-labelledby="interests-title">
    <div className="section-heading"><div><span className="section-label">{t.interests.label}</span><h2 id="interests-title">{t.interests.title}<span className="interests-accent">.</span></h2></div><p>{t.interests.lead}<br /> <span>{t.interests.sub}</span></p></div>
    <div className="interests-layout">
      <div className="interests-list" role="group" aria-label={t.interests.group}>{interests.map((item, index) => {
        const Icon = icons[item.id];
        const selected = item.id === activeId;
        return <button key={item.id} className={`interest-item${selected ? ' active' : ''}`} aria-pressed={selected} aria-controls="interest-stage" onClick={() => setActiveId(item.id)}>
          <span className="interest-item__index">{String(index + 1).padStart(2, '0')}</span>
          <Icon size={18} aria-hidden="true" />
          <span className="interest-item__label">{item.label}</span>
          <span className="interest-item__kicker">{item.kicker}</span>
        </button>;
      })}</div>
      <div className="interest-panel">
        <div id="interest-stage" key={active.id} className="interest-stage"><HobbyVideo src={asset(active.video)} poster={asset(active.poster)} label={active.label} focus={active.focus} paused={paused} /></div>
        <div className="interest-copy" aria-live="polite">
          <h3>{active.title}</h3>
          <p>{active.text}</p>
          {active.playlist && <>
            <iframe className="interest-spotify" title={t.interests.playlist(active.playlist.name)} src={`https://open.spotify.com/embed/playlist/${active.playlist.id}?utm_source=generator&theme=0`} width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            <a className="text-link" href={spotifyProfile} target="_blank" rel="noreferrer">{t.interests.spotify} <ArrowUpRight size={15} /></a>
          </>}
        </div>
      </div>
    </div>
  </section>;
}
