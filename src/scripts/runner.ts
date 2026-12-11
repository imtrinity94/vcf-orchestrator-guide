// Cloudblogger Editor runners for the whole browser tab, one per engine page.
// The client router (Head.astro) keeps #cbe-runner-host across pages, so the runner frames,
// and the Rhino engines loaded in them, survive navigation where the browser supports
// Element.moveBefore (Chrome and Edge 133+). Elsewhere the frames reload on each page.
// Engine pages (Cloudblogger Editor 3.3+):
//   main  /              Rhino compiled to JavaScript (TeaVM): ready in about a second, no Java classes or E4X
//   java  /cheerpj.html  Rhino in a Java runtime (CheerpJ): slower to start, runs Java classes and E4X
// A sample goes to the Java engine page when it has data-java="1" (Runnable's `java` prop) or its
// code uses Java classes or E4X.
// Protocol (embed mode): we send { type: 'cbe-run', code, inputs, title, java };
// the runner answers 'cbe-ready' when its engine is loaded and 'cbe-done' after each run; the Java
// engine page also sends 'cbe-retry' when it reloads after a stall and 'cbe-error' when it gives up.

const ORIGIN = 'https://cloudblogger-editor.vercel.app';
const PAGES = { main: ORIGIN + '/', java: ORIGIN + '/cheerpj.html' } as const;
type Engine = keyof typeof PAGES;

const frames: Partial<Record<Engine, HTMLIFrameElement>> = {};
const ready: Partial<Record<Engine, boolean>> = {};
const queued: Partial<Record<Engine, HTMLElement | null>> = {};
let active: HTMLElement | null = null;

const host = () => document.getElementById('cbe-runner-host');

function b64url(s: string) {
  return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
// The code as the copy button has it (Expressive Code joins lines with U+007F).
function codeOf(sample: HTMLElement) {
  const btn = sample.querySelector<HTMLElement>('[data-code]');
  if (btn) return (btn.dataset.code || '').replace(/\u007f/g, '\n');
  return sample.querySelector('pre')?.textContent || '';
}
// Java classes or E4X: the main (TeaVM) engine has neither.
const NEEDS_JAVA = /\b(java|javax|Packages)\s*\.|\bJavaImporter\b|\bJavaAdapter\b|\bnew\s+XML(List)?\b|=\s*<[A-Za-z][\w:.-]*[\s>\/]/;
function engineOf(sample: HTMLElement): Engine {
  return sample.dataset.java === '1' || NEEDS_JAVA.test(codeOf(sample)) ? 'java' : 'main';
}
// Input boxes hold strings; the editor takes JavaScript expressions, so each is sent as a JSON string.
function inputsOf(sample: HTMLElement) {
  return Array.from(sample.querySelectorAll<HTMLInputElement>('.cbe-input')).map((i) => ({
    name: i.dataset.name || '', value: JSON.stringify(i.value),
  }));
}
function linkFor(sample: HTMLElement, embed: boolean) {
  const ins = inputsOf(sample);
  const engine = engineOf(sample);
  return PAGES[engine] + '#' + (embed ? 'embed=1' : 'run=1') + (engine === 'java' ? '&java=1' : '') +
    '&title=' + encodeURIComponent(sample.dataset.title || '') + '&code=' + b64url(codeOf(sample)) +
    (ins.length ? '&in=' + b64url(JSON.stringify(ins)) : '');
}
function setState(sample: HTMLElement | null, text: string) {
  document.querySelectorAll('.cbe-state').forEach((s) => (s.textContent = ''));
  if (sample) sample.querySelector('.cbe-state')!.textContent = text;
}
// Frames found in the host after a page swap (the host persists; this module's state does too).
function frameFor(engine: Engine) {
  const h = host();
  const f = frames[engine];
  if (f && h && f.parentElement === h) return f;
  const found = h?.querySelector<HTMLIFrameElement>(`iframe[data-engine="${engine}"]`) || null;
  if (found) frames[engine] = found; else delete frames[engine];
  return found;
}

// A frame never moves within the page (that would reload it): it is laid over the open slot.
function place() {
  const h = host();
  if (!active || !h || !active.isConnected) return;
  const f = frameFor(engineOf(active));
  if (!f) return;
  const r = active.querySelector('.cbe-slot')!.getBoundingClientRect();
  const hr = h.getBoundingClientRect();
  f.style.left = r.left - hr.left + 'px';
  f.style.top = r.top - hr.top + 'px';
  f.style.width = r.width + 'px';
  f.style.height = r.height + 'px';
}
function hideFrames() {
  host()?.querySelectorAll('iframe').forEach((f) => f.classList.remove('cbe-shown'));
}
function showClose(sample: HTMLElement | null) {
  document.querySelectorAll<HTMLElement>('.cbe-close').forEach((b) => (b.hidden = true));
  if (sample) sample.querySelector<HTMLElement>('.cbe-close')!.hidden = false;
}
// Close: hide the editor and give the page back its normal layout. The frames stay loaded (hidden),
// so the next Run on any sample starts straight away.
function hide() {
  hideFrames();
  document.querySelectorAll('.cbe-slot.cbe-open').forEach((s) => s.classList.remove('cbe-open'));
  showClose(null);
  active = null;
}
function send(engine: Engine, sample: HTMLElement) {
  frameFor(engine)!.contentWindow!.postMessage({
    type: 'cbe-run', code: codeOf(sample), inputs: inputsOf(sample), title: sample.dataset.title,
    java: engine === 'java',
  }, ORIGIN);
}
function run(sample: HTMLElement) {
  if (active && active !== sample) active.querySelector('.cbe-slot')!.classList.remove('cbe-open');
  active = sample;
  sample.querySelector('.cbe-slot')!.classList.add('cbe-open');
  showClose(sample);
  const h = host();
  if (!h) return;
  const engine = engineOf(sample);
  let f = frameFor(engine);
  if (!f) {
    f = document.createElement('iframe');
    f.title = engine === 'java' ? 'Cloudblogger Editor runner (Java engine)' : 'Cloudblogger Editor runner';
    f.dataset.engine = engine;
    f.src = linkFor(sample, true);
    h.appendChild(f);
    frames[engine] = f;
    ready[engine] = false;
  }
  hideFrames();
  if (ready[engine]) send(engine, sample);
  else {
    queued[engine] = sample;
    setState(sample, engine === 'java'
      ? 'Starting the Java engine (first run only, can take 30 seconds or more)…'
      : 'Starting the engine (first run only)…');
  }
  f.classList.add('cbe-shown');
  place();
}

window.addEventListener('message', (e) => {
  if (e.origin !== ORIGIN) return;
  const engine = (Object.keys(PAGES) as Engine[]).find((k) => frames[k] && e.source === frames[k]!.contentWindow);
  if (!engine) return;
  if (e.data && e.data.type === 'cbe-ready') {
    ready[engine] = true;
    const q = queued[engine];
    if (q && q === active) setState(null, '');
    if (q && q.isConnected) send(engine, q);
    queued[engine] = null;
  } else if (e.data && e.data.type === 'cbe-retry') {
    // The Java engine page reloads itself once when its Java runtime download stalls.
    ready[engine] = false;
    if (active && engineOf(active) === engine) setState(active, 'The Java runtime download stalled, retrying…');
  } else if (e.data && e.data.type === 'cbe-error') {
    ready[engine] = false;
    if (active && engineOf(active) === engine) {
      setState(active, "The Java engine couldn't start (its Java runtime download stalled). Try Open in editor ↗ later.");
    }
    // Start afresh on the next Run.
    frameFor(engine)?.remove();
    delete frames[engine];
    queued[engine] = null;
  }
});
window.addEventListener('resize', place);
new ResizeObserver(place).observe(document.documentElement);

document.addEventListener('astro:before-swap', () => { hide(); queued.main = queued.java = null; setState(null, ''); });
document.addEventListener('astro:after-swap', () => {
  // Without moveBefore the moved frames reload; each says 'cbe-ready' again when its engine is back.
  if (!('moveBefore' in Element.prototype)) { ready.main = false; ready.java = false; }
});
document.addEventListener('astro:page-load', () => {
  document.querySelectorAll<HTMLElement>('.cbe-sample:not([data-bound])').forEach((sample) => {
    sample.dataset.bound = '1';
    const open = sample.querySelector<HTMLAnchorElement>('.cbe-open')!;
    const refresh = () => (open.href = linkFor(sample, false));
    refresh();
    sample.querySelectorAll('.cbe-input').forEach((i) => i.addEventListener('input', refresh));
    sample.querySelector('.cbe-run')!.addEventListener('click', () => run(sample));
    sample.querySelector('.cbe-close')!.addEventListener('click', () => {
      if (active === sample) {
        // A queued run for this sample is dropped; the engine keeps loading in the background.
        if (queued.main === sample) queued.main = null;
        if (queued.java === sample) queued.java = null;
        setState(null, '');
        hide();
      }
    });
  });
});
