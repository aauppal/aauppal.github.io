// Home page: two battery packs drive the same trip, one with active cell balancing.
{
  const fig = document.getElementById('packs');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fig && !still) {
    const START = [94, 80, 89, 71, 85, 97];  // charge of each cell, percent
    const LOSS = 0.985;                      // part of the moved charge that arrives
    const SPEED = 11;                        // percent used per second
    const button = document.getElementById('replay');
    const packs = [...fig.querySelectorAll('.pack')].map(el => ({
      on: el.dataset.mode === 'on', cells: [...el.querySelectorAll('i')],
      dot: el.querySelector('b'), say: el.querySelector('.pack__say'), end: el.querySelector('.pack__say').textContent
    }));
    let last = 0, wait = 0;
    const draw = p => {
      p.q.forEach((q, i) => p.cells[i].style.setProperty('--q', Math.max(0, q).toFixed(1)));
      p.dot.style.setProperty('--d', p.d.toFixed(1));
    };
    const reset = () => {
      packs.forEach(p => { p.q = [...START]; p.d = 0; p.done = false; p.say.textContent = 'On the road'; draw(p); });
      button.hidden = true; last = 0; wait = 0.9;
      requestAnimationFrame(step);
    };
    const step = now => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (wait > 0) wait -= dt;
      else for (const p of packs) {
        if (p.done) continue;
        if (p.on) {
          const mean = p.q.reduce((a, b) => a + b) / p.q.length;
          p.q = p.q.map(q => { const move = (mean - q) * 0.9 * dt; return q + (move > 0 ? move * LOSS : move); });
        }
        p.q = p.q.map(q => q - SPEED * dt);
        p.d += SPEED * dt;
        if (Math.min(...p.q) <= 0.3) { p.done = true; p.say.textContent = p.end; if (p.on) p.q = p.q.map(() => 0); }
        draw(p);
      }
      if (packs.every(p => p.done)) button.hidden = false;
      else requestAnimationFrame(step);
    };
    button.addEventListener('click', reset);
    reset();
  }
}

// Publications page: filter the list while typing.
{
  const box = document.getElementById('find');
  if (box) {
    box.closest('form').hidden = false;
    box.closest('form').addEventListener('submit', e => e.preventDefault());
    const count = document.getElementById('found');
    const items = [...document.querySelectorAll('.pub')].map(el => [el, el.textContent.toLowerCase()]);
    box.addEventListener('input', () => {
      const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
      let n = 0;
      for (const [el, text] of items) { el.hidden = !words.every(w => text.includes(w)); if (!el.hidden) n++; }
      document.querySelectorAll('.year, .pubs').forEach(g => { g.hidden = !g.querySelector('.pub:not([hidden])'); });
      count.textContent = words.length ? (n === 1 ? '1 publication found' : n + ' publications found') : '';
    });
  }
}
