import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as data from '../data';
import pt from './pt';
import en from './en';
import es from './es';
import fr from './fr';
import zh from './zh';

// Each language names itself, so visitors recognise theirs whatever the page is showing.
export const LANGS = [
  { code: 'pt', name: 'Português', short: 'PT', html: 'pt-BR' },
  { code: 'en', name: 'English', short: 'EN', html: 'en' },
  { code: 'es', name: 'Español', short: 'ES', html: 'es' },
  { code: 'fr', name: 'Français', short: 'FR', html: 'fr' },
  { code: 'zh', name: '中文', short: '中', html: 'zh-Hans' },
];
const dictionaries = { pt, en, es, fr, zh };
const storageKey = 'portfolio-lang';
const fallback = 'en';

// ?lang=xx in a shared link wins, then the visitor's last choice, then the browser's languages.
function detect() {
  const known = code => (code && dictionaries[code.toLowerCase().slice(0, 2)] ? code.toLowerCase().slice(0, 2) : null);
  try { const fromUrl = known(new URLSearchParams(location.search).get('lang')); if (fromUrl) return fromUrl; } catch {}
  try { const saved = known(localStorage.getItem(storageKey)); if (saved) return saved; } catch {}
  for (const code of navigator.languages || [navigator.language]) { const match = known(code); if (match) return match; }
  return fallback;
}

// Interface strings: the chosen language over Portuguese, so a missing key still shows something.
function deepMerge(base, over) {
  if (!over) return base;
  const out = { ...base };
  for (const [key, value] of Object.entries(over)) {
    out[key] = value && typeof value === 'object' && !Array.isArray(value) && typeof base[key] === 'object' && !Array.isArray(base[key]) ? deepMerge(base[key] || {}, value) : value;
  }
  return out;
}

const byId = (items, over) => (over ? items.map(item => (over[item.id] ? { ...item, ...over[item.id] } : item)) : items);
const byIndex = (items, over) => (over ? items.map((item, index) => ({ ...item, ...over[index] })) : items);

// Long content stays in src/data.js (Portuguese); a language overrides it by id (or position for lists without ids).
function buildContent(content = {}) {
  const tools = content.toolNames || {};
  return {
    projects: byId(data.projects, content.projects),
    papers: byIndex(data.papers, content.papers),
    interests: byId(data.interests, content.interests),
    aboutText: content.aboutText || data.aboutText,
    aboutFacts: byId(data.aboutFacts, content.aboutFacts),
    journey: byId(data.journey, content.journey),
    toolGroups: data.toolGroups.map(group => ({ ...group, ...content.toolGroups?.[group.id], items: group.items.map(item => ({ ...item, name: tools[item.name] || item.name })) })),
    languages: byIndex(data.languages, content.languages),
    landings: byId(data.landings, content.landings),
    reels: byId(data.reels, content.reels),
  };
}

const I18nContext = createContext(null);

// `page` picks which block of the dictionary holds the <title> and description (a project page has its own).
export function I18nProvider({ children, page }) {
  const [lang, setLangState] = useState(detect);
  const value = useMemo(() => {
    const dictionary = dictionaries[lang];
    const t = deepMerge(pt, dictionary === pt ? null : { ...dictionary, content: undefined });
    return { lang, t, content: buildContent(dictionary.content), info: LANGS.find(item => item.code === lang) };
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = value.info.html;
    const meta = (page && value.t[page]?.meta) || value.t.meta;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [value, page]);

  function setLang(code) {
    if (!dictionaries[code]) return;
    try { localStorage.setItem(storageKey, code); } catch {}
    // Keep the address shareable: a copied link opens in the language on screen.
    try { const url = new URL(location.href); url.searchParams.set('lang', code); history.replaceState(history.state, '', url); } catch {}
    setLangState(code);
  }

  return <I18nContext.Provider value={{ ...value, setLang }}>{children}</I18nContext.Provider>;
}

export function useI18n() { return useContext(I18nContext); }

// Every language's name for each terminal command, so "projects", "projetos" or "proyectos" all work.
export const terminalAliases = Object.values(dictionaries).reduce((aliases, dictionary) => {
  Object.entries(dictionary.terminal?.names || {}).forEach(([command, name]) => { aliases[name.toLowerCase()] = command; });
  Object.keys(pt.terminal.names).forEach(command => { aliases[command] = command; });
  return aliases;
}, {});
