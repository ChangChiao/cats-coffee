/* 音效都是現場合成，沒有音檔 */
import { $ } from './dom.js';
import { rand } from './util.js';

export let audio;
export let soundOn = true;
let purrGain;

export const getAudio = () => {
  if (!soundOn) return null;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state == 'suspended') audio.resume().catch(() => {});
  } catch {
    return null;
  }
  return audio;
};

export function tone(f0, f1, d, type = 'sine', v = 0.12, at = 0) {
  const a = getAudio();
  if (!a) return;
  const o = a.createOscillator(),
    g = a.createGain(),
    t = a.currentTime + at;
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + d);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + d);
}

export function meow(c) {
  const a = getAudio();
  if (!a) return;
  const t = a.currentTime,
    d = rand(0.5, 0.75),
    f = 560 * c.pitch * rand(0.94, 1.06),
    o = a.createOscillator(),
    b = a.createBiquadFilter(),
    g = a.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(f * 0.8, t);
  o.frequency.linearRampToValueAtTime(f * 1.25, t + d * 0.35);
  o.frequency.linearRampToValueAtTime(f * 0.75, t + d);
  b.type = 'bandpass';
  b.Q.value = 3.5;
  b.frequency.setValueAtTime(700, t);
  b.frequency.linearRampToValueAtTime(2100, t + d * 0.4);
  b.frequency.linearRampToValueAtTime(800, t + d);
  g.gain.setValueAtTime(0.001, t);
  g.gain.linearRampToValueAtTime(0.2, t + d * 0.2);
  g.gain.linearRampToValueAtTime(0.001, t + d);
  o.connect(b).connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + d);
  c.mw = d;
}

function purr(on) {
  if (on && !purrGain) {
    const a = getAudio();
    if (!a) return;
    const n = a.createBuffer(1, a.sampleRate, a.sampleRate),
      x = n.getChannelData(0);
    for (let i = 0; i < x.length; i++)
      x[i] = (Math.random() * 2 - 1) * Math.pow(Math.abs(Math.sin((i / a.sampleRate) * Math.PI * 25)), 2);
    const s = a.createBufferSource(),
      f = a.createBiquadFilter();
    purrGain = a.createGain();
    s.buffer = n;
    s.loop = true;
    f.type = 'lowpass';
    f.frequency.value = 260;
    purrGain.gain.value = 0;
    s.connect(f).connect(purrGain).connect(a.destination);
    s.start();
  }
  if (purrGain) purrGain.gain.setTargetAtTime(on && soundOn ? 0.5 : 0, audio.currentTime, 0.12);
}

let purrLeft = 0;
export const purrFor = (sec) => (purrLeft = sec);

export function stepPurr(dt) {
  purrLeft -= dt;
  if (purrGain || purrLeft > 0) purr(purrLeft > 0);
}

export const crunch = () => [0, 0.13, 0.27].forEach((t) => tone(rand(260, 340), 90, 0.07, 'square', 0.05, t));
export const clink = () => [0, 0.06, 0.11].forEach((t, i) => tone(2300 - i * 430, 900, 0.25, 'triangle', 0.12, t));
let rainGain;

export function rainSound(on) {
  const a = on ? audio : null;
  if (on && a && !rainGain) {
    const n = a.createBuffer(1, a.sampleRate * 2, a.sampleRate),
      d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(),
      f = a.createBiquadFilter();
    rainGain = a.createGain();
    s.buffer = n;
    s.loop = true;
    f.type = 'lowpass';
    f.frequency.value = 900;
    rainGain.gain.value = 0;
    s.connect(f).connect(rainGain).connect(a.destination);
    s.start();
  }
  if (rainGain) rainGain.gain.setTargetAtTime(on ? 0.035 : 0, audio.currentTime, 0.5);
}

export function initSound() {
  $('bSnd').onclick = (e) => {
    soundOn = !soundOn;
    e.target.textContent = soundOn ? '聲音開' : '聲音關';
    e.target.setAttribute('aria-pressed', soundOn);
    if (!soundOn) purr(false);
    else getAudio();
  };
}
