const test = require('node:test');
const assert = require('node:assert/strict');
const {
  picks,
  ranked,
  playerURL,
  readProgress,
  downloadFor,
} = require('./catalog.js');

test('catalogue IDs are unique and well formed', () => {
  assert.equal(new Set(picks.map((t) => t.id)).size, picks.length);
  for (const t of picks) {
    assert.match(t.id, /^tt\d{7,}$/);
    if (downloadFor(t)) continue;
    assert.match(playerURL(t), /^https:\/\/vidy\.st\/(movie|tv)\/\d+/);
  }
});
test('search tolerates typos, punctuation and transpositions', () => {
  for (const [query, match] of [
    ['prisn brake', 'Prison Break'],
    ['braking baad', 'Breaking Bad'],
    ['oppnhiemer', 'Oppenheimer'],
    ['interstelar', 'Interstellar'],
    ['spider man across', 'Spider-Man: Across the Spider-Verse'],
    ['dune', 'Dune'],
  ])
    assert.equal(ranked(picks, query)[0]?.name, match);
  assert.deepEqual(ranked(picks, '   '), []);
});
test('movie and TV links preserve the selected episode and resume time', () => {
  const movie = picks[0],
    show = picks.find((t) => t.name === 'Prison Break');
  const url = new URL(playerURL(show, 3, 8, 125.6));
  assert.equal(url.pathname, '/tv/2288/3/8');
  assert.equal(url.searchParams.get('progress'), '125');
  assert.equal(new URL(playerURL(show)).pathname, '/tv/2288/1/1');
  assert.equal(new URL(playerURL(movie)).pathname, '/movie/693134');
  assert.equal(new URL(playerURL(movie)).searchParams.has('progress'), false);
  assert.throws(() => playerURL({ tmdb: 0 }));
});
test('progress accepts only the active frame and Vidy origins', () => {
  const source = {};
  const event = {
    source,
    origin: 'https://vidy.st',
    data: JSON.stringify({
      event: 'timeupdate',
      currentTime: 97,
      duration: 302,
    }),
  };
  assert.deepEqual(readProgress(event, source), {
    ended: false,
    time: 97,
    duration: 302,
  });
  assert.equal(readProgress(event, {}), undefined);
  assert.equal(
    readProgress({ ...event, origin: 'https://vidy.st.example.com' }, source),
    undefined,
  );
  assert.equal(readProgress({ ...event, data: 'not JSON' }, source), undefined);
  assert.equal(
    readProgress(
      { ...event, data: '{"event":"timeupdate","currentTime":-1}' },
      source,
    ),
    undefined,
  );
  assert.equal(
    readProgress(
      { ...event, data: '{"type":"MEDIA_DATA","data":"ignore"}' },
      source,
    ),
    undefined,
  );
  assert.equal(
    readProgress(
      {
        ...event,
        origin: 'https://www.vidy.st',
        data: '{"type":"PLAYER_EVENT","data":{"event":"ended"}}',
      },
      source,
    ).ended,
    true,
  );
});

test('downloads use specific listed video files and never fall back to an unrelated movie or episode', () => {
  const films = picks.filter((t) => downloadFor(t));
  assert.equal(films.length, 4);
  assert.equal(downloadFor(picks[0]), undefined);
  for (const t of films) {
    const file = downloadFor(t);
    assert.equal(new URL(file.url).origin, 'https://upload.wikimedia.org');
    assert.ok(file.url.endsWith('.webm'));
    assert.ok(file.page.endsWith(file.url.split('/').pop()));
    assert.ok(file.credit && file.license && file.size && file.quality);
    assert.equal(downloadFor({ ...t, type: 'series' }, 1, 1), undefined);
  }
});
test('Vidy autoplay is enabled and the site no longer prompts twice', () => {
  const app = require('node:fs').readFileSync(__dirname + '/app.js', 'utf8');
  assert.equal(
    new URL(playerURL(picks[0])).searchParams.get('autoplay'),
    'true',
  );
  assert.match(app, /allow="encrypted-media; autoplay \*; fullscreen \*"/);
  assert.doesNotMatch(
    app,
    /askToPlay|pendingPlay|Load Vidy|<iframe[^>]*sandbox/,
  );
});
