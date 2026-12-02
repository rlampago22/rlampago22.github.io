import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';
import { useI18n } from '../i18n';
import './CommandPalette.css';

// Accent- and case-insensitive, so "pesquisa", "Pésquisa" and "PESQ" all match.
const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

// A command palette (Ctrl/⌘+K or "/"): every section, project and action of the site in one searchable list.
// `items` are { id, group, label, hint?, keywords?, icon?, run }; `run` may return a message to show before closing.
export default function CommandPalette({ open, onClose, items }) {
  const { t } = useI18n();
  const p = t.palette;
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const closeTimer = useRef(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open) { if (dialog.open) dialog.close(); return undefined; }
    setQuery(''); setActive(0); setMessage('');
    dialog.showModal();
    inputRef.current?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = oldOverflow; clearTimeout(closeTimer.current); };
  }, [open]);

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter(item => { const text = normalize(`${item.label} ${item.hint || ''} ${item.keywords || ''} ${item.group}`); return words.every(word => text.includes(word)); });
  }, [items, query]);

  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }); }, [active]);

  function run(item) {
    if (!item) return;
    const result = item.run();
    if (typeof result === 'string') { setMessage(result); closeTimer.current = setTimeout(onClose, 900); }
    else onClose();
  }
  function onKeyDown(event) {
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive(index => Math.min(results.length - 1, index + 1)); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(index => Math.max(0, index - 1)); }
    else if (event.key === 'Home') { event.preventDefault(); setActive(0); }
    else if (event.key === 'End') { event.preventDefault(); setActive(results.length - 1); }
    else if (event.key === 'Enter') { event.preventDefault(); run(results[active]); }
  }

  let lastGroup = null;
  return <dialog ref={dialogRef} className="command-palette" aria-label={p.title} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === dialogRef.current) onClose(); }}>
    {open && <div className="command-palette__panel">
      <div className="command-palette__search">
        <Search size={18} aria-hidden="true" />
        <input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={onKeyDown} placeholder={p.placeholder} aria-label={p.placeholder} role="combobox" aria-expanded="true" aria-controls="command-results" aria-activedescendant={results[active] ? `command-${results[active].id}` : undefined} autoComplete="off" spellCheck="false" />
        <kbd>Esc</kbd>
      </div>
      <ul id="command-results" ref={listRef} className="command-palette__list" role="listbox" aria-label={p.title}>
        {results.map((item, index) => {
          const header = item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          const Icon = item.icon;
          return <li key={item.id} role="presentation">
            {header && <span className="command-palette__group" aria-hidden="true">{header}</span>}
            <div id={`command-${item.id}`} role="option" aria-selected={index === active} className="command-palette__item" onMouseMove={() => setActive(index)} onClick={() => run(item)}>
              {Icon ? <Icon size={16} aria-hidden="true" /> : <span className="command-palette__dot" aria-hidden="true" />}
              <span className="command-palette__label">{item.label}</span>
              {item.hint && <span className="command-palette__hint">{item.hint}</span>}
              {index === active && <CornerDownLeft size={14} className="command-palette__enter" aria-hidden="true" />}
            </div>
          </li>;
        })}
        {!results.length && <li className="command-palette__empty" role="presentation">{p.empty(query)}</li>}
      </ul>
      <div className="command-palette__footer" role="status">{message || p.keys}</div>
    </div>}
  </dialog>;
}
