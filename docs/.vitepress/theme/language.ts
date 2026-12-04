// Which language the manual shows.
// - ?lang=xx in the address (the app's マニュアル button adds the app's language) chooses it and is remembered.
// - Picking a language in the menu is remembered; 自動 / Auto forgets it again.
// - Otherwise (自動) the browser's language decides; a language the manual does not have shows English.
// The same page is kept when the language changes.
const CODES = ['ja', 'en', 'ko', 'zh', 'ru', 'de'];
const KEY = 'prestar-docs-language';

const read = () => {try {return localStorage.getItem(KEY);} catch {return null;}};
const write = (value: string | null) => {try {if (value) localStorage.setItem(KEY, value); else localStorage.removeItem(KEY);} catch {}};

function detect(): string {
  for (const value of navigator.languages || [navigator.language]) {
    const code = String(value || '').toLowerCase().split('-')[0];
    if (CODES.includes(code)) return code;
  }
  return 'en';
}
// The page path without the base and the language folder, and the language it is in.
function split(base: string, pathname: string) {
  let rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  const first = rest.split('/')[0];
  if (CODES.includes(first) && first !== 'ja') return {code: first, rest: rest.slice(first.length + 1)};
  return {code: 'ja', rest};
}
const target = (base: string, code: string, rest: string) => base + (code === 'ja' ? '' : code + '/') + rest;

type Router = {onBeforeRouteChange?: (to: string) => Awaitable<void | boolean>};
type Awaitable<T> = T | Promise<T>;

export function setupLanguage(base: string, router: Router) {
  const go = (code: string, keepQuery = false) => {
    const {code: current, rest} = split(base, location.pathname);
    if (code === current) return false;
    location.replace(target(base, code, rest) + (keepQuery ? location.search : '') + location.hash);
    return true;
  };
  const params = new URLSearchParams(location.search), asked = params.get('lang');
  if (asked === 'auto') write(null);
  else if (asked && CODES.includes(asked)) write(asked);
  if (asked) {params.delete('lang'); const q = params.toString(); history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + location.hash);}
  const chosen = read();
  go(chosen && CODES.includes(chosen) ? chosen : detect());
  // The language menu (desktop and phone) moves between language folders: remember that choice. 自動 / Auto links to
  // ?lang=auto: forget the choice and stay on this page in the reader's language.
  const before = router.onBeforeRouteChange;
  router.onBeforeRouteChange = to => {
    const url = new URL(to, location.href);
    if (url.search.includes('lang=auto')) {write(null); go(detect()); return false;}
    const next = split(base, url.pathname).code;
    if (next !== split(base, location.pathname).code) write(next);
    return before?.(to);
  };
}
