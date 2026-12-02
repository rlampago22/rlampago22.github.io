import { Languages } from 'lucide-react';
import { useI18n } from '../i18n';
import './Toolbox.css';

export default function Toolbox({ asset }) {
  const { t, content: { toolGroups, languages } } = useI18n();
  return <section id="ferramentas" className="toolbox-section section-wrap" aria-labelledby="toolbox-title">
    <div className="section-heading"><div><span className="section-label">{t.toolbox.label}</span><h2 id="toolbox-title">{t.toolbox.title}<span className="toolbox-accent">.</span></h2></div><p>{t.toolbox.lead}<br /> <span>{t.toolbox.sub}</span></p></div>
    <div className="toolbox-layout">
      <div className="toolbox-groups">{toolGroups.map(group => <article key={group.id} className={`toolbox-group toolbox-group--${group.id}`}>
        <h3>{group.title}</h3>
        {group.note && <p>{group.note}</p>}
        <ul>{group.items.map(item => <li key={item.name}>{item.logo && <img src={asset(`${item.logo}.svg`)} alt="" data-logo={item.logo} width="14" height="14" />}{item.name}</li>)}</ul>
      </article>)}</div>
      <aside className="toolbox-languages" aria-labelledby="languages-title">
        <div className="toolbox-languages__head"><Languages size={18} aria-hidden="true" /><h3 id="languages-title">{t.toolbox.languages}</h3></div>
        <ul>{languages.map(language => <li key={language.name}>
          <div><strong>{language.name}</strong><span>{language.level}</span></div>
          <span className="toolbox-dots" role="img" aria-label={t.toolbox.dots(language.level, language.value)}>{Array.from({ length: 5 }, (_, index) => <i key={index} className={index < language.value ? 'on' : ''} />)}</span>
        </li>)}</ul>
      </aside>
    </div>
  </section>;
}
