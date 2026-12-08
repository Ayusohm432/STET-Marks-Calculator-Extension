(() => {
  const root = document.documentElement;
  const old = document.getElementById('stm');
  if (old) { old.remove(); root.classList.remove('stm-on'); return; }

  const items = [...document.querySelectorAll('tr')].map(row => {
    const td = row.querySelectorAll(':scope > td');
    const q = td.length >= 5 ? parseInt(td[0].textContent, 10) : 0;
    if (!q) return null;
    const mine = td[2].textContent.match(/[1-4]/)?.[0];
    const key = td[3].textContent.match(/[1-4]/g) || [];
    const state = !mine ? 'blank' : key.includes(mine) ? 'right' : 'wrong';
    row.dataset.stm = state;
    return { q, row, state, mine, key };
  }).filter(Boolean);
  if (!items.length) return alert('No questions found. Wait for the answer key to load, then click again.');

  const count = (s, list = items) => list.filter(i => i.state === s).length;
  const score = count('right'), total = items.length;
  const section = (name, list) => list.length
    ? `<tr><td>${name}</td><td>${count('right', list)}/${list.length}</td><td>${count('wrong', list)}</td><td>${count('blank', list)}</td></tr>` : '';
  const cut = [['General', 50], ['BC', 45.5], ['EBC', 42.5], ['SC/ST/PwD/Women', 40]].map(([name, pct]) => {
    const need = total * pct / 100;
    return `<tr><td>${name}</td><td>${need}</td><td>${score >= need ? 'Met' : 'Short'}</td></tr>`;
  }).join('');

  const bar = document.createElement('aside');
  bar.id = 'stm';
  bar.innerHTML = `
    <button data-act="close" aria-label="Close sidebar">✕</button>
    <header><div class="stm-ring" style="--p:${score / total * 100}"><b>${score}</b><span>of ${total}</span></div>
      <p>🎯 ${(score / total * 100).toFixed(2)}% marks</p></header>
    <details open><summary>👤 Student details</summary>
      <input id="stm-name" placeholder="Name"><input id="stm-roll" placeholder="Roll / application no.">
      <input id="stm-cat" placeholder="Category"></details>
    <table><tr><th>Section</th><th>Right</th><th>Wrong</th><th>Blank</th></tr>
      ${section('Q1–100', items.filter(i => i.q <= 100))}
      ${section('Q101+', items.filter(i => i.q > 100))}
      ${section('Total', items)}</table>
    <table><tr><th>Category</th><th>Needed</th><th>Status</th></tr>${cut}</table>
    <small>Cut-offs are as reported online. Confirm with BSEB.</small>
    <nav><button data-act="card">🏅 Score card</button><button data-act="pdf">📄 Answer key PDF</button><button data-act="next">⏭ Next wrong</button></nav>
    <nav>${['all', 'right', 'wrong', 'blank'].map(f => `<button data-filter="${f}">${f} (${f === 'all' ? total : count(f)})</button>`).join('')}</nav>
    <div class="stm-grid"></div>
    <p class="stm-info">Click a number to go to that question.</p>`;

  const grid = bar.querySelector('.stm-grid');
  for (const i of items) {
    const b = document.createElement('button');
    b.textContent = i.q;
    b.dataset.state = i.state;
    b.onclick = () => {
      i.row.hidden = false;
      i.row.scrollIntoView({ behavior: 'smooth', block: 'center' });
      bar.querySelector('.stm-info').textContent =
        `Q${i.q}: ${i.state}. Yours: ${i.mine || 'none'}. Key: ${i.key.join(', ') || 'check page'}.`;
    };
    grid.append(b);
  }
  const show = f => items.forEach((i, n) => {
    const visible = f === 'all' || i.state === f;
    i.row.hidden = !visible;
    grid.children[n].hidden = !visible;
  });
  bar.onclick = e => {
    const { filter, act } = e.target.dataset;
    if (filter) show(filter);
    if (act === 'next') {
      const w = items.filter(i => i.state === 'wrong');
      if (w.length) grid.children[items.indexOf(w[pos++ % w.length])].click();
    }
    if (act === 'card') scoreCard();
    if (act === 'pdf') printKey();
    if (act === 'close') {
      show('all'); bar.remove(); root.classList.remove('stm-on');
    }
  };
  let pos = 0;
  const val = id => bar.querySelector('#stm-' + id).value.trim() || '-';
  const details = () => [['Name', val('name')], ['Roll / application no.', val('roll')], ['Category', val('cat')]];
  const title = document.body.innerText.match(/^.*P[12] \d.*Batch.*$/m)?.[0] || document.title;
  const summary = [`Score: ${score} / ${total} (${(score / total * 100).toFixed(2)}%)`,
    `Q1-100: ${count('right', items.filter(i => i.q <= 100))}    Q101+: ${count('right', items.filter(i => i.q > 100))}`,
    `Right: ${score}    Wrong: ${count('wrong')}    Blank: ${count('blank')}`];

  function scoreCard() {
    const c = Object.assign(document.createElement('canvas'), { width: 1200, height: 800 });
    const x = c.getContext('2d');
    const box = (l, t, w, h, color) => { x.fillStyle = color; x.beginPath(); x.roundRect(l, t, w, h, 20); x.fill(); };
    const text = (v, l, t, font, color = '#17202a', max = 500) => { x.font = font + ' system-ui'; x.fillStyle = color; x.fillText(v, l, t, max); };
    box(0, 0, 1200, 800, '#eef4f9');
    const g = x.createLinearGradient(0, 0, 1200, 0);
    g.addColorStop(0, '#08558c'); g.addColorStop(1, '#15a0c8');
    box(30, 30, 1140, 150, g);
    text('Bihar STET estimated score card', 70, 100, 'bold 44px', '#fff', 1000);
    text(title, 70, 148, '26px', '#fff', 1000);
    box(30, 205, 700, 330, '#fff');
    details().forEach(([k, v], n) => { text(k, 70, 270 + n * 95, '22px', '#5d6d7e'); text(v, 70, 310 + n * 95, 'bold 32px', '#17202a', 620); });
    box(755, 205, 415, 330, '#fff');
    x.lineWidth = 26;
    [['#dde6ee', 1], ['#27864a', score / total]].forEach(([color, part]) => {
      x.strokeStyle = color; x.beginPath(); x.arc(962, 370, 125, -Math.PI / 2, -Math.PI / 2 + part * 2 * Math.PI); x.stroke();
    });
    x.textAlign = 'center';
    text(`${score}/${total}`, 962, 375, 'bold 52px');
    text(`${(score / total * 100).toFixed(2)}%`, 962, 420, '28px', '#5d6d7e');
    [['Right', score, '#27864a'], ['Wrong', count('wrong'), '#c0392b'], ['Blank', count('blank'), '#b58900']].forEach(([k, v, color], n) => {
      box(30 + n * 385, 560, 370, 140, color);
      text(v, 215 + n * 385, 635, 'bold 56px', '#fff'); text(k, 215 + n * 385, 678, '26px', '#fff');
    });
    text('Unofficial. Calculated from the answer key, not issued by BSEB.', 600, 755, '22px', '#5d6d7e', 1100);
    Object.assign(document.createElement('a'), { href: c.toDataURL('image/png'), download: 'stet-score-card.png' }).click();
  }

  function printKey() {
    const box = document.createElement('div');
    box.id = 'stm-print';
    const head = document.createElement('div');
    head.className = 'stm-head';
    head.textContent = ['Unofficial marked answer key', title, ...details().map(d => d.join(': ')), ...summary].join('\n');
    const table = document.createElement('table');
    for (const i of items) {
      const row = i.row.cloneNode(true);
      row.hidden = false;
      row.querySelectorAll('button, td:nth-child(5)').forEach(el => el.remove());
      row.children[2].append(` (${i.state === 'right' ? '✔ Correct' : i.state === 'wrong' ? '✘ Wrong' : 'Blank'})`);
      row.children[3].prepend('Key: ');
      table.append(row);
    }
    box.append(head, table);
    document.body.append(box);
    window.addEventListener('afterprint', () => box.remove(), { once: true });
    window.print();
  }
  root.append(bar);
  const header = document.querySelector('.header')?.innerText.split('\n').map(t => t.trim()) || [];
  bar.querySelector('#stm-name').value = header.find(t => /^[A-Z][A-Z .]+$/.test(t) && !t.includes('STET')) || '';
  root.classList.add('stm-on');
})();
