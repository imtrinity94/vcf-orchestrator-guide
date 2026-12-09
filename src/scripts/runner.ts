// One Cloudblogger Editor runner for the whole browser tab.
// The client router (Head.astro) keeps #cbe-runner-host across pages, so the runner frame,
// and the Rhino engine loaded in it, survive navigation where the browser supports
// Element.moveBefore (Chrome and Edge 133+). Elsewhere the frame reloads on each page.
// Protocol (Cloudblogger Editor 2.4.0+ embed mode): we send { type: 'cbe-run', code, v, inputs, title };
// the runner answers 'cbe-ready' when its engine is loaded and 'cbe-done' after each run.

const ORIGIN = 'https://cloudblogger-editor.vercel.app';
const BASE = ORIGIN + '/';

let frame: HTMLIFrameElement | null = null;
let ready = false;
let active: HTMLElement | null = null;
let queued: HTMLElement | null = null;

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
const versionOf = (sample: HTMLElement) => sample.querySelector<HTMLSelectElement>('.cbe-vsel')!.value;
// Input boxes hold strings; the editor takes JavaScript expressions, so each is sent as a JSON string.
function inputsOf(sample: HTMLElement) {
  return Array.from(sample.querySelectorAll<HTMLInputElement>('.cbe-input')).map((i) => ({
    name: i.dataset.name || '', value: JSON.stringify(i.value),
  }));
}
function linkFor(sample: HTMLElement, embed: boolean) {
  const ins = inputsOf(sample);
  return BASE + '#v=' + versionOf(sample) + (embed ? '&embed=1' : '&run=1') +
    '&title=' + encodeURIComponent(sample.dataset.title || '') + '&code=' + b64url(codeOf(sample)) +
    (ins.length ? '&in=' + b64url(JSON.stringify(ins)) : '');
}
function setState(sample: HTMLElement | null, text: string) {
  document.querySelectorAll('.cbe-state').forEach((s) => (s.textContent = ''));
  if (sample) sample.querySelector('.cbe-state')!.textContent = text;
}

// The frame never moves within the page (that would reload it): it is laid over the open slot.
function place() {
  const h = host();
  if (!frame || !active || !h || !active.isConnected) return;
  const r = active.querySelector('.cbe-slot')!.getBoundingClientRect();
  const hr = h.getBoundingClientRect();
  frame.style.left = r.left - hr.left + 'px';
  frame.style.top = r.top - hr.top + 'px';
  frame.style.width = r.width + 'px';
  frame.style.height = r.height + 'px';
}
function hide() {
  if (frame) frame.classList.remove('cbe-shown');
  document.querySelectorAll('.cbe-slot.cbe-open').forEach((s) => s.classList.remove('cbe-open'));
  active = null;
}
function send(sample: HTMLElement) {
  frame!.contentWindow!.postMessage({
    type: 'cbe-run', v: versionOf(sample), code: codeOf(sample), inputs: inputsOf(sample), title: sample.dataset.title,
  }, ORIGIN);
}
function run(sample: HTMLElement) {
  if (active && active !== sample) active.querySelector('.cbe-slot')!.classList.remove('cbe-open');
  active = sample;
  sample.querySelector('.cbe-slot')!.classList.add('cbe-open');
  const h = host();
  if (!h) return;
  frame = h.querySelector('iframe');
  if (!frame) {
    frame = document.createElement('iframe');
    frame.title = 'Cloudblogger Editor runner';
    frame.src = linkFor(sample, true);
    h.appendChild(frame);
    ready = false;
  }
  if (ready) send(sample);
  else { queued = sample; setState(sample, 'Starting the engine (first run only)…'); }
  frame.classList.add('cbe-shown');
  place();
}

window.addEventListener('message', (e) => {
  if (!frame || e.source !== frame.contentWindow || e.origin !== ORIGIN) return;
  if (e.data && e.data.type === 'cbe-ready') {
    ready = true;
    setState(null, '');
    if (queued && queued.isConnected) send(queued);
    queued = null;
  }
});
window.addEventListener('resize', place);
new ResizeObserver(place).observe(document.documentElement);

document.addEventListener('astro:before-swap', () => { hide(); queued = null; setState(null, ''); });
document.addEventListener('astro:after-swap', () => {
  // Without moveBefore the moved frame reloads; it says 'cbe-ready' again when its engine is back.
  if (!('moveBefore' in Element.prototype)) ready = false;
});
document.addEventListener('astro:page-load', () => {
  document.querySelectorAll<HTMLElement>('.cbe-sample:not([data-bound])').forEach((sample) => {
    sample.dataset.bound = '1';
    const open = sample.querySelector<HTMLAnchorElement>('.cbe-open')!;
    const refresh = () => (open.href = linkFor(sample, false));
    refresh();
    sample.querySelector('.cbe-vsel')!.addEventListener('change', refresh);
    sample.querySelectorAll('.cbe-input').forEach((i) => i.addEventListener('input', refresh));
    sample.querySelector('.cbe-run')!.addEventListener('click', () => run(sample));
  });
});
