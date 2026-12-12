/* The Buildstruct Codebook: shared shell and helpers. No build step, no dependencies. */
(function () {
  const D = window.CODEBOOK_DOCS || [];
  const C = window.CODEBOOK_CATS || [];
  const S = window.CODEBOOK_SPECS || [];

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = (k) => new URLSearchParams(location.search).get(k);
  const doc = (id) => D.find((d) => d.id === id);
  const cat = (id) => C.find((c) => c.id === id);
  const docsIn = (cid) => D.filter((d) => d.cats.includes(cid));
  const fmt = (n, dp = 0) => Number(n).toLocaleString('en-PK', { maximumFractionDigits: dp, minimumFractionDigits: 0 });
  const pdfAt = (d, page) => d.pdf + (page ? '#page=' + page : '');

  const MARK = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0B0B0C"/><rect x="16" y="13" width="8" height="38" fill="#fff"/><path d="M26 13h9a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6h-9z" fill="#fff"/><path d="M26 32h13a7 7 0 0 1 7 7v5a7 7 0 0 1-7 7H26z" fill="#fff"/></svg>';
  const ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };

  function header() {
    const page = location.pathname.split('/').pop() || 'index.html';
    const links = [
      ['category.html', 'Categories', 'index.html#categories'],
      ['checker.html', 'Plot checker'],
      ['search.html', 'Search'],
      ['glossary.html', 'Glossary'],
      ['library.html', 'All documents']
    ];
    const nav = links.map(([p, label, href]) => `<a href="${href || p}"${page === p ? ' aria-current="page"' : ''}>${label}</a>`).join('');
    const el = document.createElement('header');
    el.className = 'top';
    el.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html" aria-label="The Buildstruct Codebook, home">${MARK}<span class="wordmark">THE BUILDSTRUCT</span><span class="sub">CODEBOOK</span></a>
      <div class="nav-slot"></div>
      <div class="top-actions">
        <a class="icon-btn" href="search.html" aria-label="Search">${ICON.search}</a>
        <a class="btn btn-dark btn-sm" href="checker.html">Check a plot</a>
        <button class="icon-btn menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
      </div></div>`;
    document.body.prepend(el);
    const navEl = document.createElement('nav'); navEl.className = 'nav'; navEl.id = 'nav'; navEl.setAttribute('aria-label', 'Main'); navEl.innerHTML = nav;
    const scrim = document.createElement('div'); scrim.className = 'scrim';
    const slot = el.querySelector('.nav-slot');
    const place = () => { const mobile = matchMedia('(max-width:980px)').matches; if (mobile && navEl.parentNode !== document.body) { document.body.append(navEl, scrim); } else if (!mobile && navEl.parentNode !== slot) { slot.append(navEl); scrim.remove(); toggle(false); } };
    const btn = el.querySelector('.menu-btn');
    const toggle = (open) => { navEl.classList.toggle('open', open); scrim.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
    place(); addEventListener('resize', place);
    btn.addEventListener('click', () => toggle(!navEl.classList.contains('open')));
    scrim.addEventListener('click', () => toggle(false));
    const onScroll = () => el.classList.toggle('scrolled', scrollY > 4);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  function footer() {
    const el = document.createElement('footer');
    el.className = 'foot';
    const catLinks = C.slice(0, 6).map((c) => `<a href="category.html?c=${c.id}">${esc(c.title)}</a>`).join('');
    const catLinks2 = C.slice(6).map((c) => `<a href="category.html?c=${c.id}">${esc(c.title)}</a>`).join('');
    el.innerHTML = `<div class="wrap">
      <div><div class="brand" style="margin-bottom:14px">${MARK}<span class="wordmark">THE BUILDSTRUCT</span></div>
        <p style="max-width:22rem;margin:0">The CDA bye laws, sorted by what you are building. A reading aid by The Buildstruct, not legal advice: the notified CDA document is the final word.</p></div>
      <div><h4>Categories</h4>${catLinks}</div>
      <div><h4>More</h4>${catLinks2}</div>
      <div><h4>Tools</h4><a href="checker.html">Plot checker</a><a href="search.html">Search</a><a href="glossary.html">Glossary</a><a href="library.html">All documents</a><a href="https://www.cda.gov.pk/lawsAndRegulations" rel="noopener">CDA bye laws page</a></div>
      <div class="legal"><span>© The Buildstruct Private Limited</span><span>Sources: Capital Development Authority, Islamabad</span></div></div>`;
    document.body.append(el);
  }

  function reveal() {
    const els = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e, i) => { e.style.transitionDelay = Math.min((e.dataset.i || 0) * 70, 520) + 'ms'; io.observe(e); });
  }

  function srcLink(docId, page, label) {
    const d = doc(docId); if (!d) return '';
    return `<a href="doc.html?d=${d.id}${page ? '&p=' + page : ''}">${esc(label || d.short)}${page ? ', PDF p. ' + page : ''}</a> · <a href="${pdfAt(d, page)}" target="_blank" rel="noopener">CDA PDF</a>`;
  }

  function specBlock(s) {
    let html = `<div class="card spec-block" id="${s.id}"><div class="head"><h3 class="h3">${esc(s.title)}</h3><span class="src">${srcLink(s.doc, s.page)}</span></div>`;
    if (s.desc) html += `<p class="desc">${esc(s.desc)}</p>`;
    if (s.table) {
      html += `<div class="table-box"><table class="spec"><thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
        s.table.rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i ? 'num' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>';
    }
    if (s.rows && s.rows.length) {
      html += `<div class="table-box"${s.table ? ' style="margin-top:18px"' : ''}><table class="spec"><thead><tr><th>Rule</th><th>Value</th><th>What it means on site</th></tr></thead><tbody>` +
        s.rows.map((r) => `<tr><td style="font-weight:500">${esc(r[0])}</td><td class="num" style="white-space:normal">${esc(r[1])}</td><td class="mean">${esc(r[2])}</td></tr>`).join('') + '</tbody></table></div>';
    }
    return html + '</div>';
  }

  function sb(v) { return v ? v + "'" : '—'; }
  function houseTable(key) {
    const H = window.CODEBOOK_HOUSES, t = H[key];
    const rows = t.rows.map((r) => `<tr><td style="font-weight:500">${esc(r.type)}</td><td class="num">${r.size[0] ? r.size[0] + '–' : 'up to '}${r.size[1]}</td><td class="num">${r.front[1] > 900 ? r.front[0] + '+' : r.front[0] + '–' + r.front[1]}</td><td class="num">${sb(r.sb[0])}</td><td class="num">${sb(r.sb[1])}</td><td class="num">${sb(r.sb[2])}</td><td class="num">${sb(r.sb[3])}</td><td>${esc(r.units)}</td><td class="mean">${esc(r.porch)}</td><td class="mean">${esc(r.mumty)}</td><td class="num">${esc(r.plinth)}</td></tr>`).join('');
    return `<div class="card spec-block" id="houses-${key}"><div class="head"><h3 class="h3">${esc(t.title)}</h3><span class="src">${srcLink(t.doc, t.page, 'ICT BCR 2020, amended 2023')}</span></div>
      <p class="desc">${esc(t.desc)}</p>
      <div class="table-box"><table class="spec" style="min-width:980px"><thead><tr><th>Type</th><th>Plot (sq yd)</th><th>Frontage (ft)</th><th>Front</th><th>Side 1</th><th>Side 2</th><th>Rear</th><th>Units</th><th>Car porch</th><th>Mumty</th><th>Plinth</th></tr></thead><tbody>${rows}</tbody></table></div>
      <ul class="notes">${H.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
      <p class="src" style="margin-top:12px">Notes: ${H.notesSrc.map((s) => srcLink(s.doc, s.page, 'BCR 2023')).join(' · ')}</p></div>`;
  }

  /* Text loading and search, shared by search.html and doc.html */
  const cache = {};
  function loadText(id) {
    if (!cache[id]) cache[id] = fetch('data/text/' + id + '.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
    return cache[id];
  }
  const norm = (s) => s.toLowerCase().replace(/[‘’`]/g, "'").replace(/[“”]/g, '"');
  function terms(q) { return norm(q).split(/\s+/).map((t) => t.replace(/[^\w.'/:-]/g, '')).filter((t) => t.length > 1); }
  function highlight(text, ts) {
    let out = esc(text);
    ts.forEach((t) => { const re = new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); out = out.replace(re, '<mark>$1</mark>'); });
    return out;
  }
  function snippet(text, ts, len = 260) {
    const low = norm(text);
    const rare = ts.slice().sort((a, b) => low.split(a).length - low.split(b).length)[0];
    let at = low.indexOf(rare), best = -1, i = at;
    while (i >= 0) { const win = low.slice(Math.max(0, i - 120), i + 160); const n = ts.filter((t) => win.includes(t)).length; if (n > best) { best = n; at = i; } i = low.indexOf(rare, i + 1); }
    const start = Math.max(0, at - 90);
    let s = text.slice(start, start + len).replace(/\s+/g, ' ').trim();
    return (start > 0 ? '… ' : '') + s + (start + len < text.length ? ' …' : '');
  }

  window.CB = { D, C, S, esc, qs, doc, cat, docsIn, fmt, pdfAt, specBlock, houseTable, srcLink, loadText, terms, highlight, snippet, norm };

  document.addEventListener('DOMContentLoaded', () => { header(); footer(); reveal(); });
})();
