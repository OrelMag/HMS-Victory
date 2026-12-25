// The ship's company as a tree of command, in the side panel: from Lord Nelson down, each man under the one he answers to.
// A click on a name goes to the man. Those known to have been aboard but not drawn stand in grey.
import { title } from './company.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export class Roster {
  constructor({ crew, info, onMan }) {
    this.crew = crew; this.info = info; this.onMan = onMan; this.at = 0;
    this.byId = new Map([...crew.men, ...crew.absent].map((m) => [String(m.id), m]));
    this.open = new Set(crew.men.filter((m) => m.men > 100).map((m) => String(m.id)));
    // One listener for the tree and for the links on a man's card.
    info.addEventListener('click', (e) => {
      const b = e.target.closest('[data-man]'); if (b) { e.preventDefault(); this.at = info.scrollTop; onMan(this.byId.get(b.dataset.man)); return; }
      if (e.target.closest('[data-company]')) this.show(this.last);
    });
  }

  link(m) { return m.absent ? `<span class="away">${esc(title(m))}</span>` : `<button class="man" data-man="${m.id}">${esc(title(m))}</button>`; }

  row(m) {
    const what = [m.name && m.rank, m.duty].filter(Boolean).join(', '), head = `${this.link(m)}${what ? ` <small>${esc(what)}</small>` : ''}`;
    if (!m.under.length) return `<div class="leaf${m.absent ? ' away' : ''}"${m.absent ? ` title="${esc(m.source)}"` : ''}>${head}${m.absent ? `<small> · ${esc(m.note)}</small>` : ''}</div>`;
    return `<details data-id="${m.id}"><summary>${head} <small class="n">· ${m.men} ${m.men === 1 ? 'man' : 'men'}</small></summary></details>`;
  }
  // The men under one are written when he is first opened.
  fill(d) {
    if (!d.open || d.dataset.done) return; d.dataset.done = 1;
    d.insertAdjacentHTML('beforeend', `<div class="under">${this.byId.get(d.dataset.id).under.map((m) => this.row(m)).join('')}</div>`); this.wire(d);
  }
  wire(el) {
    for (const d of el.querySelectorAll('details:not([data-wired])')) {
      d.dataset.wired = 1; d.addEventListener('toggle', () => { this.open[d.open ? 'add' : 'delete'](d.dataset.id); this.fill(d); });
      if (this.open.has(d.dataset.id)) { d.open = true; this.fill(d); }
    }
  }

  // who: opened down to him, and marked.
  show(who = null) {
    const { crew, info } = this, w = crew.onWatch(), drawn = crew.men.length;
    for (let q = who?.chief; q; q = q.chief) this.open.add(String(q.id));
    info.classList.add('company'); info.style.display = 'block';
    info.innerHTML = `<button class="close" aria-label="Close">×</button><h2>The ship's company</h2><div class="deck">${drawn} men, and whom each answers to</div>
      <p>Officer of the watch: ${this.link(w)}</p><div class="tree">${this.row(crew.head)}</div>
      <div class="src">She had about 820 at Trafalgar; ${drawn} are shown. In grey: known to have been aboard, but not shown. Names from R. H. Mackenzie, <i>The Trafalgar Roll</i> (1913), and W. Beatty's <i>Narrative</i> (1807). Which officer had which guns, and all numbered men, are assumed.</div>`;
    info.querySelector('.close').onclick = () => { info.style.display = 'none'; };
    this.wire(info); const el = who && info.querySelector(`.tree [data-man="${who.id}"]`);
    if (el) { el.classList.add('here'); el.scrollIntoView({ block: 'center' }); } else info.scrollTop = this.at;
  }

  // Whom he answers to and who answers to him, for his card.
  chain(m) {
    this.last = m; const few = m.under.slice(0, 8), more = m.under.length - few.length;
    return `<div class="chain">${m.chief ? `<b>Answers to:</b> ${this.link(m.chief)}<br>` : ''}${m.under.length ? `<b>Under him:</b> ${few.map((q) => this.link(q)).join(', ')}${more ? ` and ${more} more` : ''}${m.men > m.under.length ? ` (${m.men} men in all)` : ''}<br>` : ''}<button data-company>See him in the ship's company</button></div>`;
  }
}
