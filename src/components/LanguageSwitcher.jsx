import { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { LANGS, useI18n } from '../i18n';
import './LanguageSwitcher.css';

// Globe button in the header that opens a short list of languages, each written in its own language.
export default function LanguageSwitcher() {
  const { lang, setLang, t, info } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    listRef.current?.querySelector('[aria-checked="true"]')?.focus();
    const outside = event => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  function onKeyDown(event) {
    if (event.key === 'Escape') { setOpen(false); rootRef.current?.querySelector('.lang-switch__button')?.focus(); return; }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const items = [...listRef.current.querySelectorAll('button')];
    const index = items.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[next].focus();
  }

  function choose(code) {
    setLang(code);
    setOpen(false);
    rootRef.current?.querySelector('.lang-switch__button')?.focus();
  }

  return <div className="lang-switch" ref={rootRef} onKeyDown={onKeyDown}>
    <button className="lang-switch__button" aria-haspopup="menu" aria-expanded={open} aria-label={`${t.language.button}: ${info.name}`} title={t.language.choose} onClick={() => setOpen(value => !value)}>
      <Globe size={14} aria-hidden="true" /><span>{info.short}</span>
    </button>
    {open && <div className="lang-switch__menu" role="menu" aria-label={t.language.choose} ref={listRef}>
      {LANGS.map(item => <button key={item.code} role="menuitemradio" aria-checked={item.code === lang} lang={item.html} onClick={() => choose(item.code)}>
        <span>{item.name}</span>{item.code === lang && <Check size={14} aria-hidden="true" />}
      </button>)}
    </div>}
  </div>;
}
