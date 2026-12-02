import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Languages, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { reelSeries } from '../data';
import { useI18n } from '../i18n';
import './Reels.css';

const formatTime = seconds => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`;

// Phones fanned out in perspective. Only the one in front has a <video>; it plays muted
// while the section is on screen and the site's animations are running.
export default function Reels({ asset, paused }) {
  const { t, content: { reels } } = useI18n();
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const swipeRef = useRef(null);
  const total = reels.length;
  const current = reels[active];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
    if (paused || !visible) video.pause();
    else video.play().catch(() => setPlaying(false));
  }, [active, paused, visible]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (videoRef.current) videoRef.current.muted = muted; }, [muted]);

  function go(step) { setActive(index => (index + step + total) % total); }
  function togglePlay() {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => {}); else video.pause();
  }
  function toggleSound() {
    setMuted(value => !value);
    if (videoRef.current?.paused) videoRef.current.play().catch(() => {});
  }
  function onKeyDown(event) {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
  }
  function onPointerDown(event) { swipeRef.current = event.clientX; }
  function onPointerUp(event) {
    if (swipeRef.current == null) return;
    const distance = event.clientX - swipeRef.current;
    swipeRef.current = null;
    if (Math.abs(distance) > 45) go(distance < 0 ? 1 : -1);
  }

  return <section id="videos" className="reels-section section-wrap" aria-labelledby="reels-title">
    <div className="reels-copy">
      <span className="section-label">{t.reels.label}</span>
      <h2 id="reels-title">{t.reels.title}<span className="reels-accent">.</span></h2>
      <p className="reels-lead">{t.reels.lead}<br /> <span>{t.reels.sub}</span></p>
      <ol className="reels-pipeline">{t.reels.pipeline.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
      <div className="reels-series">{Object.entries(reelSeries).map(([id, series]) => <a key={id} href={series.url} target="_blank" rel="noreferrer" className={current.series === id ? 'is-current' : ''}>
        <Instagram size={16} aria-hidden="true" />
        <span><strong>{series.handle}</strong><small>{t.reels.series[id]}</small></span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>)}</div>
      {t.reels.language && <p className="reels-language"><Languages size={14} aria-hidden="true" /> {t.reels.language}</p>}
    </div>

    <div className="reels-stage" ref={stageRef} role="region" aria-roledescription="carousel" aria-label={t.reels.stage} tabIndex={0} onKeyDown={onKeyDown}>
      <div className="reels-track" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { swipeRef.current = null; }}>
        {reels.map((reel, index) => {
          let offset = index - active;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const distance = Math.abs(offset);
          const front = offset === 0;
          return <div key={reel.id} className="reel-phone" style={{ '--o': offset, '--d': distance }} data-front={front || undefined} data-far={distance > 2 || undefined} aria-hidden={!front} onClick={front ? undefined : () => setActive(index)} title={front ? undefined : t.reels.choose(reel.title)}>
            <div className="reel-phone__screen">
              {front
                ? <video ref={videoRef} key={reel.id} src={asset(`reels/${reel.id}.mp4`)} poster={asset(`reels/${reel.id}-poster.jpg`)} muted loop playsInline preload={visible ? 'metadata' : 'none'} aria-label={reel.title} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onClick={togglePlay} />
                : <img src={asset(`reels/${reel.id}-poster.jpg`)} alt="" loading="lazy" draggable="false" />}
            </div>
          </div>;
        })}
      </div>

      <div className="reels-controls">
        <button className="icon-button" onClick={() => go(-1)} aria-label={t.reels.prev}><ArrowLeft size={16} /></button>
        <button className="icon-button" onClick={togglePlay} aria-label={playing ? t.reels.pause : t.reels.play}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
        <span className="reels-position" aria-live="polite">{t.reels.position(active + 1, total)}</span>
        <button className="icon-button" onClick={toggleSound} aria-label={muted ? t.reels.soundOn : t.reels.soundOff} aria-pressed={!muted}>{muted ? <VolumeX size={15} /> : <Volume2 size={15} />}</button>
        <button className="icon-button" onClick={() => go(1)} aria-label={t.reels.next}><ArrowRight size={16} /></button>
      </div>
      <div className="reels-caption" aria-live="polite">
        <span>{reelSeries[current.series]?.handle || current.byline} · {current.topic} · {formatTime(current.duration)}</span>
        <h3>{current.title}</h3>
      </div>
    </div>
  </section>;
}
