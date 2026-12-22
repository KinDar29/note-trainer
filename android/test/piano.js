// Test only. Replaces the microphone with a made-up piano, so a robot can play the game:
// eight slightly stretched partials that fade at different speeds, a hammer click, room noise.
(() => {
  let c, out;
  navigator.mediaDevices.getUserMedia = async () => {
    c = new AudioContext(); await c.resume(); out = c.createMediaStreamDestination();
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = (Math.random() - .5) * .004;
    const n = c.createBufferSource(); n.buffer = b; n.loop = true; n.connect(out); n.start();
    return out.stream;
  };
  const notes = {};
  function note(m) {
    if (notes[m]) return notes[m];
    const sr = c.sampleRate, len = Math.round(sr * 1.6), b = c.createBuffer(1, len, sr), x = b.getChannelData(0);
    const f = 440 * Math.pow(2, (m - 69) / 12), B = .0004;
    for (let k = 1; k <= 8; k++) {
      const fk = f * k * Math.sqrt(1 + B * k * k); if (fk > sr * .45) break;
      const w = 2 * Math.PI * fk / sr, a = .5 / Math.pow(k, 1.25), d = Math.exp(-(1.1 + .55 * k + f / 500) / sr);
      let e = a; for (let i = 0; i < len; i++) { x[i] += e * Math.sin(w * i + k); e *= d; }
    }
    for (let i = 0; i < sr * .012; i++) x[i] += (Math.random() - .5) * .5 * (1 - i / (sr * .012));
    for (let i = 0; i < sr * .003; i++) x[i] *= i / (sr * .003);
    let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); for (let i = 0; i < len; i++) x[i] /= p;
    return notes[m] = b;
  }
  window.press = (m, hold = .25, at = 0) => {
    const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime + .02 + at; s.buffer = note(m); s.connect(g).connect(out);
    g.gain.setValueAtTime(.3, t); g.gain.setValueAtTime(.3, t + hold); g.gain.setTargetAtTime(0, t + hold, .045); s.start(t); s.stop(t + hold + .5);
  };
  // plays the whole round at a steady speed, each key overlapping the next one a little
  window.playAll = (gap, over) => {
    const r = NoteAdventure.round, k = r.keys.slice(); k.forEach(note);
    k.forEach((m, i) => press(m, k[i + 1] === m ? gap * .55 : gap + over, .2 + i * gap)); return k.length * gap;
  };
  // plays a round for two hands: every moment `gap` seconds after the last one was heard; answers how it went
  window.robot2 = (gap, secs) => new Promise(done => {
    const r = NoteAdventure.round, t0 = performance.now(); let mo = -1, at = 0, again = 0, wrong = 0; [...new Set(r.keys)].forEach(note);
    const lose = r.lose.bind(r); r.lose = ev => { wrong++; return lose(ev); };
    const id = setInterval(() => {
      const now = performance.now(), w = r.wants();
      if (r.over || now - t0 > secs * 1000) { clearInterval(id); done({ seconds: +((now - t0) / 1000).toFixed(1), freed: r.freed, first: r.clean, of: r.notes.length, over: r.over, again, wrong, together: r.together, pairs: r.pairs }); return; }
      if (!w) return;
      if (w.mo !== mo) { mo = w.mo; at = now + gap * 1000; return; }
      if (now < at) return;
      if (at < now - 900) again += w.want.length;
      if (at) { for (const n of r.notes.slice(r.i, r.i + 2)) if (n.mo === mo) press(n.m, Math.min(1.4, Math.max(.3, n.dur * gap * 1.3)), Math.random() * .05); at = now + 1400; }
    }, 15);
  });
  // plays each bird a moment after it can be seen, for `secs` seconds
  window.robot = (think, secs) => new Promise(done => {
    const r = NoteAdventure.round, t0 = performance.now(); let last = -1, since = 0, key = 0; [...new Set(r.keys)].forEach(note);
    const base = r.speed(Object.assign(Object.create(r), { t: 0 })), log = [];
    const id = setInterval(() => {
      const t = (performance.now() - t0) / 1000; if (log.length < t / 10) log.push(+(r.speed(r) / base).toFixed(2));
      if (r.over || t > secs) { clearInterval(id); done({ seconds: +t.toFixed(1), freed: r.freed, over: r.over, speed: log, why: r.why || '' }); return; }
      if (r.i !== last) { last = r.i; since = performance.now(); }
      // a finger has to lift before it can press the same key again
      const n = r.notes[r.i], wait = think + (n && n.m === key ? .2 : 0);
      if (n && since && performance.now() - since > wait * 1000 && n.x - r.cam < r.units() - 1) { since = 0; key = n.m; press(n.m, .2); }
    }, 15);
  });
})();
