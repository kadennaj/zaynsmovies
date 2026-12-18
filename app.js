'use strict';
const $ = (s) => document.querySelector(s);
const main = $('#content'),
  modal = $('#modal'),
  input = $('#query');
const paths = {
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  play: 'M6 3.8a1 1 0 0 1 1.5-.86l13.1 8.2a1 1 0 0 1 0 1.72l-13.1 8.2A1 1 0 0 1 6 20.2Z',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.3',
  plus: 'M5 12h14m-7-7v14',
  check: 'm4 12 5 5L20 6',
  close: 'm5 5 14 14M19 5 5 19',
  prev: 'm15 5-7 7 7 7',
  next: 'm9 5 7 7-7 7',
  trend: 'm2 17 7-7 4 4 9-10m-7 0h7v7',
  bookmark: 'M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  star: 'm12 2 3.1 6.5 7.1 1-5.1 5 .9 7-6-3.3-6 3.3.9-7-5.1-5 7.1-1Z',
  film: 'M2 4h20v16H2zM7 4v16M17 4v16M2 9h5m10 0h5M2 15h5m10 0h5',
  tv: 'M2 4h20v14H2zM8 22h8',
  back: 'M20 12H4m7-7-7 7 7 7',
};
const icon = (k) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" class="i-${k}"><path d="${paths[k]}"/></svg>`;
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ],
  );
const button = (action, label, symbol, cls = 'round') =>
  `<button class="${cls}" data-action="${action}" title="${esc(label)}" aria-label="${esc(label)}">${icon(symbol)}</button>`;
const read = (k) => {
  try {
    let list = JSON.parse(localStorage.getItem('zayn.' + k));
    if (Array.isArray(list)) return list;
  } catch {}
  return [];
};
let saved = read('list'),
  historyList = read('history'),
  slide = 0,
  view = 0,
  detailToken = 0,
  active,
  toastTimer;
function notify(text) {
  $('#notice').textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('#notice').textContent = ''), 2400);
}
function store(k, list) {
  try {
    localStorage.setItem('zayn.' + k, JSON.stringify(list));
  } catch {
    notify('Storage is full or disabled. Changes only last this session.');
  }
}
const record = (id) => historyList.find((t) => t.id === id);
const isSaved = (id) => saved.some((t) => t.id === id);
const titles = new Map(
  [...historyList, ...saved, ...picks].map((t) => [t.id, t]),
);
const features = [picks[0], picks[3], picks[4], picks[5], picks[2]];
const scores = ['8.5', '8.6', '8.7', '9.5', '9.0'];
const duneArt =
  'https://s.yimg.com/ny/api/res/1.2/8o5.phmerD3J_hIQmfrP9A--/YXBwaWQ9aGlnaGxhbmRlcjt3PTI0MDA7aD0xMjAwO2NmPXdlYnA-/https%3A/media.zenfs.com/en/digital_spy_281/2adf29cfb87cfd76e73f06738417aef0';
const backdrops = {
  tt15239678: 'uhUO7vQQKvCTfQWubOt5MAKokbL',
  tt0816692: 'rAiYTfKGqDCRIIqo664sY9XZIvQ',
  tt0468569: 'hqkIcbrOHL86UncnHIsHVcVmzue',
};
const art = (t, wide = false, hero = false) => {
  const kind = wide ? 'background/large' : 'poster/medium';
  const urls = [
    hero && t === picks[0] && duneArt,
    wide &&
      backdrops[t.id] &&
      'https://image.tmdb.org/t/p/original/' + backdrops[t.id] + '.jpg',
    wide ? t.background : t.poster,
    'https://images.metahub.space/' + kind + '/' + t.id + '/img',
    wide && 'https://images.metahub.space/poster/medium/' + t.id + '/img',
  ].filter((u) => typeof u === 'string' && /^https:\/\//.test(u));
  return `<img alt="" ${hero ? 'fetchpriority="high"' : wide ? '' : 'loading="lazy"'} src="${esc(urls.shift())}" data-fallback="${esc([...new Set(urls)].join('|'))}">`;
};
document.addEventListener(
  'error',
  (e) => {
    const img = e.target;
    if (img.tagName !== 'IMG' || !img.hasAttribute('data-fallback')) return;
    const [next, ...rest] = img.dataset.fallback.split('|');
    if (!next) {
      img.remove();
      return;
    }
    img.dataset.fallback = rest.join('|');
    img.src = next;
  },
  true,
);

const genres = [
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Crime',
  'Documentary',
  'Drama',
  'Family',
  'Fantasy',
  'History',
  'Horror',
  'Mystery',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'War',
  'Western',
];
const typeName = (type) => (type === 'movie' ? 'Movies' : 'TV Shows');
const label = (t) => (t.type === 'movie' ? 'Movie' : 'TV Show');
const requests = new Map();
async function load(path) {
  if (requests.has(path)) return requests.get(path);
  const pending = (async () => {
    const hosts = path.startsWith('meta/')
      ? ['v3-cinemeta']
      : ['v3-cinemeta', 'cinemeta-catalogs'];
    for (const host of hosts) {
      try {
        const response = await fetch(
          'https://' + host + '.strem.io/' + path + '.json',
          { signal: AbortSignal.timeout(6500), credentials: 'omit' },
        );
        if (response.ok) return await response.json();
      } catch {}
    }
    throw Error('Catalogue unavailable');
  })();
  if (requests.size > 80) requests.delete(requests.keys().next().value);
  requests.set(path, pending);
  try {
    return await pending;
  } catch (err) {
    requests.delete(path);
    throw err;
  }
}
function register(m, type) {
  const id = m.imdb_id || m.id;
  if (!/^tt\d+$/.test(id) || !m.name) return;
  const old = titles.get(id);
  const t = {
    id,
    type,
    name: m.name,
    year: String(m.releaseInfo || m.year || '').slice(0, 4),
    genres: Array.isArray(m.genres) ? m.genres : [],
    tmdb: Number(m.moviedb_id || m.tmdb_id) || undefined,
    description: m.description,
    runtime: m.runtime,
    poster: m.poster,
    background: m.background,
  };
  for (const key in old)
    if (old[key] !== undefined && (!t[key] || key === 'tmdb'))
      t[key] = old[key];
  titles.set(id, t);
  return t;
}
async function catalog(type, filter = '', skip = 0) {
  const options = [filter, skip ? 'skip=' + skip : '']
    .filter(Boolean)
    .join('&');
  const data = await load(
    'catalog/' + type + '/top' + (options ? '/' + options : ''),
  );
  return (data.metas || []).map((m) => register(m, type)).filter(Boolean);
}
const unique = (items) => [...new Map(items.map((t) => [t.id, t])).values()];
const stamp = (time) =>
  [
    Math.floor(time / 3600) || null,
    Math.floor(time / 60) % 60,
    Math.floor(time) % 60,
  ]
    .filter((n) => n !== null)
    .map((n, i) => (i ? String(n).padStart(2, '0') : n))
    .join(':');
function saveBtn(t) {
  const on = isSaved(t.id);
  return button(
    'save',
    on ? 'Remove from My List' : 'Add to My List',
    on ? 'check' : 'plus',
    'round save' + (on ? ' on' : ''),
  );
}
function card(t, mode = '') {
  const watching = mode === 'history';
  const pct = Math.min(100, t.duration ? (100 * t.time) / t.duration : 0);
  const sub = watching
    ? [
        t.type === 'series' ? 'S' + t.season + ' E' + t.episode : '',
        stamp(t.time),
        t.duration ? 'of ' + stamp(t.duration) : '',
      ]
        .filter(Boolean)
        .join(' ')
    : mode === 'available'
      ? downloadFor(t).quality + '  •  ' + downloadFor(t).size
      : [t.year, label(t)].filter(Boolean).join('  •  ');
  return `<article data-id="${t.id}" class="${mode}">
    <button class="card" data-action="${watching ? 'play' : 'details'}">
      <span class="poster"><span aria-hidden="true">${esc(t.name)}</span>${art(t, watching)}
      <span class="play">${icon(mode === 'available' ? 'download' : 'play')}</span>${watching && pct ? `<span class="track"><span style="width:${pct}%"></span></span>` : ''}</span>
      <strong>${esc(t.name)}</strong><small>${esc(sub)}</small>
    </button>${watching ? button('forget', 'Remove from history', 'close', 'round forget') : saveBtn(t)}
  </article>`;
}
const cards = (items, mode) => items.map((t) => card(t, mode)).join('');
function shelf(title, symbol, items, href, mode = '', id = '') {
  if (!items.length) return '';
  return `<section class="shelf ${mode}" id="${id}"><div class="heading"><h2>${icon(symbol)}${title}</h2>
    <a href="#${href}">View all ${icon('next')}</a></div>
    <div class="rail">${cards(items.slice(0, 18), mode)}</div>${button('scroll', 'Scroll right', 'next', 'round scroll')}${button('reverse', 'Scroll left', 'prev', 'round reverse')}</section>`;
}

function hero() {
  const t = features[slide];
  const title =
    slide === 0
      ? `<svg class="dune" role="img" aria-label="Dune: Part Two" viewBox="0 0 456 104">
    <path d="M3 4h49a31 31 0 0 1 0 62H3 M130 2v24a40 40 0 0 0 80 0V2 M256 68V44a40 40 0 0 1 80 0v24 M382 4h72M382 35h72M382 66h72"/>
    <text x="234" y="102" text-anchor="middle">PART TWO</text></svg>`
      : esc(t.name);
  $('#hero').innerHTML = `<div class="artwork">${art(t, true, true)}</div>
    <div class="feature" data-id="${t.id}">
    <h1>${title}</h1>
    <div class="meta"><b>${icon('star')}${scores[slide]}</b><span>${t.year}</span><span>${t.runtime || 'TV Series'}</span><span>${t.genres.slice(0, 2).join(' / ')}</span></div>
    <p>${esc(t.description)}</p>
    <div class="actions"><button class="primary" data-action="play">${icon('play')}${record(t.id) ? 'Resume' : 'Watch Now'}</button>
    <button class="secondary" data-action="details">${icon('info')}More Info</button>${saveBtn(t)}</div></div>
    <div class="carousel">${button('prev', 'Previous feature', 'prev')}<div>${features.map((item, i) => `<button data-action="slide" data-slide="${i}" aria-label="${esc(item.name)}" aria-pressed="${i === slide}"></button>`).join('')}</div>${button('next', 'Next feature', 'next')}</div>`;
}
function home(v) {
  const movies = picks.filter((t) => t.type === 'movie'),
    shows = picks.filter((t) => t.type === 'series');
  main.innerHTML = `<section id="hero" aria-label="Featured titles"></section><div class="rows">
    ${shelf('Continue Watching', 'clock', historyList, 'history', 'history')}
    ${shelf('Trending Now', 'trend', picks.slice(1), 'trending', '', 'trending')}
    ${shelf('Popular Movies', 'film', movies.slice(7), 'movies', '', 'popular-movie')}
    ${shelf('Popular TV Shows', 'tv', shows.slice(4), 'tv', '', 'popular-series')}</div>`;
  hero();
  const trending = {};
  for (const type of ['movie', 'series'])
    catalog(type)
      .then((items) => {
        if (v !== view || !items.length) return;
        trending[type] = items;
        $('#popular-' + type + ' .rail').innerHTML = cards(
          items.slice(8, 26).length ? items.slice(8, 26) : items,
        );
        if (trending.movie && trending.series)
          $('#trending .rail').innerHTML = cards(
            mix(trending.movie, trending.series).slice(0, 18),
          );
      })
      .catch(() => {});
}
const mix = (a, b) =>
  Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]])
    .flat()
    .filter(Boolean);
const empty = (title, body) =>
  `<div class="empty"><h2>${title}</h2><p>${body}</p><a class="primary" href="#movies">Browse Movies</a></div>`;
function page(title, controls = '') {
  main.innerHTML = `<section class="page"><h1>${title}</h1>${controls}<div class="grid"></div><div id="status" role="status"></div></section>`;
}
async function browse(v, route, genre) {
  const type = route === 'movies' ? 'movie' : 'series';
  const trending = route === 'trending';
  page(
    trending ? 'Trending Now' : typeName(type),
    trending
      ? ''
      : `<div class="filters">${['All', ...genres].map((g) => `<a href="#${route}${g === 'All' ? '' : '/' + g}" class="${g === (genre || 'All') ? 'current' : ''}">${g}</a>`).join('')}</div>`,
  );
  let items = trending
    ? picks.slice(1)
    : picks.filter(
        (t) => t.type === type && (!genre || t.genres.includes(genre)),
      );
  const grid = $('.grid'),
    status = $('#status');
  grid.innerHTML = cards(items);
  let skip = 0;
  async function more() {
    status.textContent = 'Loading titles…';
    try {
      const batch = trending
        ? mix(
            ...(await Promise.all(
              ['movie', 'series'].map((k) => catalog(k, '', skip)),
            )),
          )
        : await catalog(
            type,
            genre ? 'genre=' + encodeURIComponent(genre) : '',
            skip,
          );
      if (v !== view) return;
      const next = unique(skip ? [...items, ...batch] : [...batch, ...items]);
      const done = !batch.length || (skip && next.length === items.length);
      items = next;
      grid.innerHTML = cards(items);
      skip += 100;
      status.innerHTML = !items.length
        ? 'No titles found.'
        : done
          ? ''
          : '<button class="secondary">Load more</button>';
    } catch {
      status.innerHTML =
        'Live catalogue unavailable. <button class="secondary">Retry</button>';
    }
    status.querySelector('button')?.addEventListener('click', more);
  }
  await more();
}
let searchTimer;
function search(term, v) {
  page('Results for “' + esc(term) + '”');
  const grid = $('.grid'),
    status = $('#status');
  grid.innerHTML = cards(ranked([...titles.values()], term).slice(0, 80));
  status.textContent = 'Searching…';
  searchTimer = setTimeout(async () => {
    const lookup = (q) =>
      Promise.allSettled(
        ['movie', 'series'].map((type) =>
          catalog(type, 'search=' + encodeURIComponent(q)),
        ),
      );
    const responses = await lookup(term);
    if (v !== view) return;
    const matched = responses.flatMap((r) => r.value || []);
    const longest = term.split(/\s+/).sort((a, b) => b.length - a.length)[0];
    if (
      !matched.length &&
      longest.length >= 4 &&
      responses.some((r) => r.status === 'fulfilled')
    ) {
      await lookup(
        longest === term
          ? term.slice(0, Math.ceil(term.length * 0.6))
          : longest,
      );
    }
    if (v !== view) return;
    const results = unique([
      ...ranked([...titles.values()], term),
      ...matched,
    ]).slice(0, 120);
    grid.innerHTML = cards(results);
    status.textContent = responses.every((r) => r.status === 'rejected')
      ? 'Live search unavailable. Showing local matches.'
      : results.length
        ? ''
        : 'No matches. Try a shorter title.';
  }, 300);
}
function render(reset = true) {
  clearTimeout(searchTimer);
  const v = ++view;
  if (reset) window.scrollTo(0, 0);
  const [route, filter] = location.hash.slice(1).split('/');
  const term = input.value.trim();
  const current = term ? '' : route || 'home';
  document
    .querySelectorAll('nav a')
    .forEach((a) =>
      a.setAttribute(
        'aria-current',
        a.hash === '#' + current ? 'page' : 'false',
      ),
    );
  if (term) return search(term, v);
  if (['movies', 'tv', 'trending'].includes(route))
    return browse(v, route, genres.includes(filter) ? filter : '');
  if (route === 'downloads') {
    page(
      'Free Downloads',
      '<p class="download-intro">Choose a film to watch or save a free WebM copy. File sizes and credits are listed with each title.</p>',
    );
    $('.grid').innerHTML = cards(
      picks.filter((t) => downloadFor(t)),
      'available',
    );
    return;
  }
  if (route === 'list' || route === 'history') {
    const list = route === 'list';
    page(list ? 'My List' : 'Continue Watching');
    const items = list ? saved : historyList;
    if (!list) $('.grid').classList.add('history');
    if (items.length)
      $('.grid').innerHTML = cards(items, list ? '' : 'history');
    else
      $('#status').innerHTML = list
        ? empty(
            'Your list is empty',
            'Use the + button on a title to save it here.',
          )
        : empty(
            'Nothing in progress',
            'Start a movie or episode to pick it up here later.',
          );
    return;
  }
  home(v);
}

const closeBtn = button('close', 'Close', 'close', 'round close');
function openModal(html, wide = false) {
  modal.classList.toggle('wide', wide);
  modal.innerHTML = closeBtn + html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function help() {
  openModal(`<div class="details"><h2 id="modal-title">Playback help</h2>
    <h3>Quality and subtitles</h3><p>Open the settings or CC control inside Vidy. Choose the highest available resolution and a subtitle language. Some streams have no quality or subtitle options.</p>
    <h3>Continue watching</h3><p>Progress and My List stay in this browser. Use the season and episode menus to switch episodes. If autoplay is blocked, press play inside the video.</p>
    <h3>Availability</h3><p>Titles come from Cinemeta and a curated collection. Vidy supplies playback. A listing doesn’t guarantee a working stream. Vidy may show ads or open other pages. If playback stalls, open Quality inside the video and choose a different server, such as Chicago.</p><h3>Free downloads</h3><p>Find films with downloadable video files under Downloads. Vidy streams have no direct download option.</p></div>`);
}
function fileOptions(t, s = 1, e = 1) {
  const file = downloadFor(t, s, e);
  if (!file) return '';
  return `<div class="file-options" data-id="${t.id}" data-season="${s}" data-episode="${e}">
    <div><a class="download" href="${esc(file.url)}" target="_blank" rel="noopener noreferrer" download="${esc(t.name)}.webm">${icon('download')}Free download</a>
    <span>WebM · ${esc(file.quality)} · ${esc(file.size)}</span></div>
    <small class="save-status" role="status">If the video opens in a tab, use Save Video As or the player’s download menu.</small>
    <small>${esc(file.credit)} · <a href="${esc(file.page)}" target="_blank" rel="noopener noreferrer">Source</a> · <a href="https://creativecommons.org/licenses/by/${file.license}/" target="_blank" rel="noopener noreferrer">CC BY ${file.license}</a></small>
  </div>`;
}
// Stream directly to disk where supported. Keep large files out of JS memory.
async function saveVideo(link, t) {
  const box = link.closest('.file-options'),
    status = box.querySelector('.save-status');
  const file = downloadFor(t, +box.dataset.season, +box.dataset.episode);
  if (!file || box.dataset.busy) return;
  box.dataset.busy = 'true';
  try {
    const handle = await window.showSaveFilePicker({
      suggestedName: link.download,
      types: [
        { description: 'WebM video', accept: { 'video/webm': ['.webm'] } },
      ],
    });
    status.textContent = 'Downloading… Keep this tab open.';
    const res = await fetch(file.url, { credentials: 'omit' });
    if (
      !res.ok ||
      !res.body ||
      !res.headers.get('content-type')?.startsWith('video/')
    )
      throw Error('File unavailable');
    const total = Number(res.headers.get('content-length'));
    let bytes = 0,
      last = -1;
    const progress = new TransformStream({
      transform(chunk, controller) {
        bytes += chunk.byteLength;
        const mb = Math.floor(bytes / 1048576);
        if (mb !== last)
          status.textContent = total
            ? 'Downloading… ' + Math.floor((100 * bytes) / total) + '%'
            : 'Downloading… ' + mb + ' MB';
        last = mb;
        controller.enqueue(chunk);
      },
    });
    await res.body.pipeThrough(progress).pipeTo(await handle.createWritable());
    status.textContent = 'Saved to your device.';
  } catch (err) {
    if (err.name === 'AbortError') status.textContent = 'Download cancelled.';
    else {
      link.dataset.direct = 'true';
      status.textContent =
        'Couldn’t save automatically. Click Free download again, then choose Save Video As.';
    }
  } finally {
    delete box.dataset.busy;
  }
}
function details(t, loading = false, failed = false) {
  const entry = record(t.id);
  const text = [t.year, label(t), t.runtime, ...t.genres.slice(0, 4)]
    .filter(Boolean)
    .join('  •  ');
  openModal(`<div class="banner">${art(t, true)}</div>
    <div class="details" data-id="${t.id}"><h2 id="modal-title">${esc(t.name)}</h2><small>${esc(text)}</small>
    <p>${esc(t.description || (loading ? 'Looking up details…' : ''))}</p>
    ${failed && !t.tmdb ? '<p>No matching TMDB ID was found. This title can’t play right now.</p>' : ''}
    <div class="actions"><button class="primary" data-action="${failed && !t.tmdb ? 'retry' : 'play'}">${icon('play')}${failed && !t.tmdb ? 'Retry' : entry ? 'Resume ' + (entry.type === 'series' ? 'S' + entry.season + ' E' + entry.episode + ' · ' : '') + stamp(entry.time) : 'Watch Now'}</button>
    ${entry ? '<button class="secondary" data-action="restart">Restart</button>' : ''}${saveBtn(t)}</div>${fileOptions(t, entry?.season, entry?.episode)}</div>`);
}
const detailsCache = new Map();
async function hydrate(t) {
  if (detailsCache.has(t.id)) return detailsCache.get(t.id);
  const { meta } = await load('meta/' + t.type + '/' + t.id);
  if (!meta || !register(meta, t.type)) throw Error('Missing title data');
  const episodes = (meta.videos || [])
    .filter((e) => Number(e.season) > 0 && Number(e.episode) > 0)
    .map((e) => ({
      s: Number(e.season),
      e: Number(e.episode),
      name: e.title || e.name || '',
    }))
    .sort((a, b) => a.s - b.s || a.e - b.e);
  detailsCache.set(t.id, episodes);
  return episodes;
}
async function show(t, play = false, restart = false) {
  const token = ++detailToken;
  const entry = record(t.id);
  const s = entry?.season || 1,
    e = entry?.episode || 1;
  const start = () =>
    startPlayer(titles.get(t.id), s, e, restart ? 0 : entry?.time || 0);
  if (downloadFor(t, s, e) && t.type === 'movie') {
    if (play) start();
    else details(t);
    return;
  }
  if (play && t.tmdb) start();
  else if (play)
    openModal(
      '<div class="details"><h2 id="modal-title">Finding the player…</h2></div>',
    );
  else details(t, true);
  try {
    await hydrate(t);
  } catch {}
  if (token !== detailToken || !modal.open) return;
  const fresh = titles.get(t.id);
  if (play && fresh.tmdb) {
    if (!active) start();
    else if (t.type === 'series') episodeControls();
  } else details(fresh, false, !fresh.tmdb);
}
function startPlayer(t, s, e, seconds = 0) {
  const file = downloadFor(t, s, e);
  const url = file ? file.url : playerURL(t, s, e, seconds);
  openModal(
    `<div class="player-heading" data-id="${t.id}"><button data-action="return" aria-label="Back to details">${icon('back')}</button><h2 id="modal-title">${esc(t.name)}</h2></div>
    ${file ? `<video controls autoplay playsinline src="${esc(url)}#t=${seconds}" aria-label="${esc(t.name)}"></video>` : `<iframe src="${esc(url)}" title="Play ${esc(t.name)}" allowfullscreen allow="encrypted-media; autoplay *; fullscreen *" referrerpolicy="strict-origin-when-cross-origin"></iframe>`}
    <div class="tools"><div id="episodes"></div>
    ${file ? fileOptions(t, s, e) : `<details><summary>Quality &amp; subtitles</summary><p>Choose HD or the highest available quality from the player settings. Use CC or Subtitles to select a language. Options vary by stream.</p></details>`}
    <button data-action="reload">Retry playback</button></div>`,
    true,
  );
  active = {
    t,
    s,
    e,
    seconds,
    source: modal.querySelector('iframe')?.contentWindow,
  };
  if (active.source) {
    const session = active;
    const tip = document.createElement('p');
    tip.setAttribute('role', 'status');
    tip.style.flexBasis = '100%';
    tip.style.margin = '0';
    tip.hidden = true;
    tip.innerHTML = 'Still at 0:00? Open <strong>Quality → Server</strong> in the video and try <strong>Chicago</strong> or another server.';
    modal.querySelector('.tools').prepend(tip);
    session.tip = tip;
    session.tipTimer = setTimeout(() => {
      if (active === session && modal.open && !session.last) tip.hidden = false;
    }, 12000);
  }
  const video = modal.querySelector('video');
  if (video) {
    const session = active;
    const report = () => {
      if (active === session && modal.open)
        saveProgress({
          time: video.currentTime,
          duration: Number.isFinite(video.duration) ? video.duration : 0,
          ended: video.ended,
        });
    };
    video.addEventListener('timeupdate', report);
    video.addEventListener('ended', report);
    video.addEventListener('error', () => {
      if (active === session)
        modal.querySelector('.save-status').textContent =
          'This browser could not play WebM. Try downloading the file.';
    });
  }
  if (t.type === 'series') episodeControls();
}
function episodeControls() {
  const { t, s, e } = active;
  const episodes = detailsCache.get(t.id) || [];
  const seasons = [...new Set([...episodes.map((item) => item.s), s])].sort(
    (a, b) => a - b,
  );
  const current = episodes.filter((item) => item.s === s);
  if (!current.some((item) => item.e === e)) current.push({ s, e, name: '' });
  const next = episodes.find(
    (item) => item.s > s || (item.s === s && item.e > e),
  );
  const controls = $('#episodes');
  controls.innerHTML = episodes.length
    ? `<select aria-label="Season" id="season">${seasons.map((n) => `<option value="${n}" ${s === n ? 'selected' : ''}>Season ${n}</option>`).join('')}</select>
    <select aria-label="Episode" id="episode">${current.map((item) => `<option value="${item.e}" ${item.e === e ? 'selected' : ''}>Ep. ${item.e} ${esc(item.name)}</option>`).join('')}</select>`
    : `<form id="jump"><label>Season <input aria-label="Season" type="number" required min="1" max="999" value="${s}"></label><label>Episode <input aria-label="Episode" type="number" required min="1" max="9999" value="${e}"></label><button>Go</button></form>`;
  if (next || !episodes.length)
    controls.insertAdjacentHTML(
      'beforeend',
      '<button id="nextEp">Next episode ' + icon('next') + '</button>',
    );
  if ($('#nextEp'))
    $('#nextEp').onclick = () => startPlayer(t, next?.s || s, next?.e || e + 1);
  if ($('#jump'))
    $('#jump').onsubmit = (ev) => {
      ev.preventDefault();
      startPlayer(
        t,
        +ev.target.elements[0].value,
        +ev.target.elements[1].value,
      );
    };
  if ($('#season'))
    $('#season').onchange = (ev) => {
      const season = +ev.target.value;
      startPlayer(
        t,
        season,
        episodes.find((item) => item.s === season)?.e || 1,
      );
    };
  if ($('#episode'))
    $('#episode').onchange = (ev) => startPlayer(t, s, +ev.target.value);
}
window.addEventListener('message', (event) => {
  if (!active || !modal.open) return;
  const update = readProgress(event, active.source);
  if (update) saveProgress(update);
});
function saveProgress(update) {
  const { t, s, e } = active;
  const time = Math.floor(update.time);
  if (active.finished || (!update.ended && (!time || time === active.last)))
    return;
  if (active.tip) {
    clearTimeout(active.tipTimer);
    active.tip.remove();
    active.tip = null;
  }
  active.finished = update.ended;
  active.last = time;
  active.seconds = time;
  historyList = historyList.filter((item) => item.id !== t.id);
  if (!update.ended)
    historyList.unshift({
      ...t,
      season: s,
      episode: e,
      time,
      duration: update.duration,
    });
  else {
    const next = detailsCache
      .get(t.id)
      ?.find((item) => item.s > s || (item.s === s && item.e > e));
    if (next)
      historyList.unshift({
        ...t,
        season: next.s,
        episode: next.e,
        time: 0,
        duration: 0,
      });
  }
  historyList = historyList.slice(0, 60);
  store('history', historyList);
}
modal.addEventListener('close', () => {
  detailToken++;
  active = null;
  modal.replaceChildren();
  render(false);
});
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      modal.close();
  }
});
document.addEventListener('click', (event) => {
  const link = event.target.closest('a.download');
  if (
    link &&
    window.showSaveFilePicker &&
    !link.dataset.direct &&
    !event.metaKey &&
    !event.ctrlKey
  ) {
    event.preventDefault();
    saveVideo(link, titles.get(link.closest('[data-id]').dataset.id));
    return;
  }
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  const id = el.closest('[data-id]')?.dataset.id;
  const t = titles.get(id);
  if (action === 'close') modal.close();
  if (action === 'details') show(t);
  if (action === 'return') {
    active = null;
    show(t);
  }
  if (action === 'reload')
    startPlayer(active.t, active.s, active.e, active.seconds);
  if (['play', 'restart'].includes(action)) show(t, true, action === 'restart');
  if (action === 'retry') show(t, true);
  if (action === 'save') {
    const remove = isSaved(id);
    saved = remove ? saved.filter((item) => item.id !== id) : [t, ...saved];
    store('list', saved);
    document
      .querySelectorAll('[data-id="' + id + '"] .save')
      .forEach((b) => (b.outerHTML = saveBtn(t)));
    if (!modal.open && location.hash === '#list' && !input.value) render(false);
    if (!modal.open)
      notify(remove ? 'Removed from My List' : 'Added to My List');
  }
  if (action === 'forget') {
    historyList = historyList.filter((item) => item.id !== id);
    store('history', historyList);
    render(false);
  }
  if (['slide', 'next', 'prev'].includes(action)) {
    slide =
      action === 'slide'
        ? Number(el.dataset.slide)
        : (slide + (action === 'next' ? 1 : -1) + features.length) %
          features.length;
    hero();
  }
  if (['scroll', 'reverse'].includes(action)) {
    const rail = el.parentElement.querySelector('.rail');
    rail.scrollBy({
      left: rail.clientWidth * (action === 'scroll' ? 1 : -1),
      behavior: 'smooth',
    });
  }
});
document.addEventListener(
  'scroll',
  (event) => {
    const rail = event.target;
    if (!rail.classList?.contains('rail')) return;
    rail.parentElement.classList.toggle('moved', rail.scrollLeft > 10);
    rail.parentElement.classList.toggle(
      'end',
      rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 5,
    );
  },
  true,
);
input.addEventListener('input', () => render());
document.addEventListener('keydown', (event) => {
  if (modal.open) return;
  if (
    event.key === '/' &&
    document.activeElement !== input &&
    !event.metaKey &&
    !event.ctrlKey
  ) {
    event.preventDefault();
    input.focus();
  }
  if (event.key === 'Escape') {
    input.value = '';
    input.blur();
    render();
  }
});
document.addEventListener('click', (event) => {
  const a = event.target.closest('a[href^="#"]');
  if (!a || event.metaKey || event.ctrlKey) return;
  input.value = '';
  if (a.hash === location.hash) render();
});
window.addEventListener('hashchange', () => {
  if (modal.open) modal.close();
  input.value = '';
  render();
});
$('#avatar').onclick = () => {
  input.value = '';
  if (location.hash === '#history') render();
  else location.hash = 'history';
};
$('#help').onclick = help;
render();
