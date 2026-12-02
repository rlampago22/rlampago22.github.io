import { useI18n } from '../i18n';
import './Landings.css';

export default function Landings({ asset }) {
  const { t, content: { landings } } = useI18n();
  return <section id="landing-pages" className="landings-section section-wrap" aria-labelledby="landings-title">
    <div className="section-heading"><div><span className="section-label">{t.landings.label}</span><h2 id="landings-title">{t.landings.title}<span className="landings-accent">.</span></h2></div><p>{t.landings.lead}<br /> <span>{t.landings.sub}</span></p></div>
    <div className="landings-grid">{landings.map(item => <article key={item.id} className="landing-card">
      <figure className="landing-shot">
        <div className="landing-shot__bar" aria-hidden="true"><span className="traffic-lights"><i /><i /><i /></span><span className="landing-shot__url">{item.domain}</span></div>
        <img src={asset(`landings/${item.id}.webp`)} alt={t.landings.alt(item.name)} width="1120" height="700" loading="lazy" />
      </figure>
      <span className="landing-card__kind">{item.kind}</span>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="tags">{item.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
    </article>)}</div>
  </section>;
}
