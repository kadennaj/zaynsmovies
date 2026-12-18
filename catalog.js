// Curated picks keep browsing, search and playback useful during a catalogue outage.
// IMDb ID, TMDB ID (negative denotes TV), title, year, genres, optional poster, runtime, summary.
const picks = [
  [
    'tt15239678',
    693134,
    'Dune: Part Two',
    2024,
    'Sci-Fi Adventure Action',
    '1pdfLvkbY9ohJlCjQH2CZjjYVvJ',
    '2h 46m',
    'Paul Atreides joins forces with Chani and the Fremen to avenge his family, torn between the woman he loves and the fate of the universe.',
  ],
  [
    'tt15398776',
    872585,
    'Oppenheimer',
    2023,
    'Drama History',
    '8Gxv8gSFCU0XGDykEGv7zR1n2ua',
    '3h 0m',
    'A physicist gathers a team in the New Mexico desert to build a weapon that will change the world.',
  ],
  [
    'tt0468569',
    155,
    'The Dark Knight',
    2008,
    'Action Crime Drama',
    'qJ2tW6WMUDux911r6m7haRef0WH',
    '2h 32m',
    'As Batman closes in on Gotham’s crime syndicates, the Joker turns the city against its own heroes.',
  ],
  [
    'tt4574334',
    -66732,
    'Stranger Things',
    2016,
    'Sci-Fi Mystery Horror',
    '49WJfeN0moxb9IPfGn8AIqMGskD',
    '',
    'When a boy vanishes in Hawkins, his friends meet a girl with extraordinary powers and uncover a world beneath their own.',
  ],
  [
    'tt0816692',
    157336,
    'Interstellar',
    2014,
    'Sci-Fi Adventure Drama',
    'gEU2QniE6E77NI6lCU6MxlNBvIx',
    '2h 49m',
    'As crops fail on Earth, a former pilot leaves his children behind to search for a new home beyond the stars.',
  ],
  [
    'tt0903747',
    -1396,
    'Breaking Bad',
    2008,
    'Crime Drama Thriller',
    'ztkUQFLlC19CCMYHW9o1zWhJRNq',
    '',
    'A chemistry teacher facing a cancer diagnosis joins a former student in the drug trade, setting his family on a dangerous path.',
  ],
  [
    'tt9362722',
    569094,
    'Spider-Man: Across the Spider-Verse',
    2023,
    'Animation Action Adventure',
    '8Vt6mWEReuy4Of61Lnj5Xj704m8',
  ],
  [
    'tt1856101',
    335984,
    'Blade Runner 2049',
    2017,
    'Sci-Fi Mystery',
    'gajva2L0rPYkEWjzgFlBXCAVBE5',
  ],
  [
    'tt0944947',
    -1399,
    'Game of Thrones',
    2011,
    'Fantasy Drama Action',
    '1XS1oqL89opfnbLl8WnZY1O1uJx',
  ],
  [
    'tt1877830',
    414906,
    'The Batman',
    2022,
    'Action Crime Mystery',
    '74xTEgt7R36Fpooo50r9T25onhq',
  ],
  [
    'tt3581920',
    -100088,
    'The Last of Us',
    2023,
    'Drama Action Horror',
    'uKvVjHNqB5VmOrdxqAt2F7J78ED',
  ],
  [
    'tt1745960',
    361743,
    'Top Gun: Maverick',
    2022,
    'Action Drama',
    '62HCnUTziyWcpDaBO2i1DX17ljH',
  ],
  [
    'tt1375666',
    27205,
    'Inception',
    2010,
    'Sci-Fi Action Thriller',
    'oYuLEt3zVCKq57qu2F8dT7NIa6f',
  ],
  ['tt1475582', -19885, 'Sherlock', 2010, 'Crime Drama Mystery'],
  ['tt0386676', -2316, 'The Office', 2005, 'Comedy'],
  ['tt0455275', -2288, 'Prison Break', 2005, 'Action Crime Drama Thriller'],
  ['tt11280740', -95396, 'Severance', 2022, 'Sci-Fi Mystery Thriller'],
  ['tt2442560', -60574, 'Peaky Blinders', 2013, 'Drama Crime'],
  ['tt2356777', -46648, 'True Detective', 2014, 'Crime Drama Mystery'],
  ['tt1632701', -37680, 'Suits', 2011, 'Comedy Drama'],
  ['tt0108778', -1668, 'Friends', 1994, 'Comedy Romance'],
  ['tt5753856', -70523, 'Dark', 2017, 'Mystery Sci-Fi Thriller'],
  ['tt1190634', -76479, 'The Boys', 2019, 'Action Comedy Sci-Fi'],
  ['tt8111088', -82856, 'The Mandalorian', 2019, 'Action Adventure Sci-Fi'],
  ['tt0898266', -1418, 'The Big Bang Theory', 2007, 'Comedy Romance'],
  ['tt5180504', -71912, 'The Witcher', 2019, 'Fantasy Adventure'],
  ['tt9140554', -84958, 'Loki', 2021, 'Adventure Sci-Fi Fantasy'],
  ['tt3032476', -60059, 'Better Call Saul', 2015, 'Crime Drama'],
  ['tt2861424', -60625, 'Rick and Morty', 2013, 'Animation Comedy Sci-Fi'],
  ['tt2560140', -1429, 'Attack on Titan', 2013, 'Animation Action Fantasy'],
  [
    'tt0417299',
    -246,
    'Avatar: The Last Airbender',
    2005,
    'Animation Adventure Fantasy',
  ],
  ['tt2085059', -42009, 'Black Mirror', 2011, 'Sci-Fi Thriller'],
  ['tt0388629', -37854, 'One Piece', 1999, 'Animation Adventure Comedy'],
  ['tt13622776', -111803, 'The White Lotus', 2021, 'Comedy Drama Mystery'],
  ['tt10919420', -93405, 'Squid Game', 2021, 'Thriller Drama Action'],
  ['tt13443470', -119051, 'Wednesday', 2022, 'Fantasy Mystery Comedy'],
  ['tt0411008', -4607, 'Lost', 2004, 'Mystery Adventure Drama'],
  ['tt4154796', 299534, 'Avengers: Endgame', 2019, 'Action Sci-Fi Adventure'],
  [
    'tt10872600',
    634649,
    'Spider-Man: No Way Home',
    2021,
    'Action Sci-Fi Adventure',
  ],
  ['tt0111161', 278, 'The Shawshank Redemption', 1994, 'Drama Crime'],
  ['tt0068646', 238, 'The Godfather', 1972, 'Drama Crime'],
  ['tt0133093', 603, 'The Matrix', 1999, 'Action Sci-Fi'],
  ['tt0110912', 680, 'Pulp Fiction', 1994, 'Crime Thriller'],
  ['tt7286456', 475557, 'Joker', 2019, 'Drama Crime Thriller'],
  ['tt0119217', 489, 'Good Will Hunting', 1997, 'Drama Romance'],
  ['tt0114709', 862, 'Toy Story', 1995, 'Animation Adventure Comedy Family'],
  ['tt1517268', 346698, 'Barbie', 2023, 'Comedy Fantasy'],
  ['tt22022452', 1022789, 'Inside Out 2', 2024, 'Animation Comedy Family'],
  ['tt0120338', 597, 'Titanic', 1997, 'Romance Drama'],
  ['tt3783958', 313369, 'La La Land', 2016, 'Romance Drama Music'],
  [
    'tt0446029',
    22538,
    'Scott Pilgrim vs. the World',
    2010,
    'Comedy Action Romance',
  ],
  ['tt0816711', 72190, 'World War Z', 2013, 'Horror Action'],
  ['tt1457767', 138843, 'The Conjuring', 2013, 'Horror Mystery'],
  ['tt5052448', 419430, 'Get Out', 2017, 'Horror Thriller'],
  ['tt2798920', 300668, 'Annihilation', 2018, 'Sci-Fi Horror Adventure'],
  ['tt6751668', 496243, 'Parasite', 2019, 'Thriller Drama Comedy'],
  ['tt0993846', 106646, 'The Wolf of Wall Street', 2013, 'Comedy Crime Drama'],
  [
    'tt0120737',
    120,
    'The Lord of the Rings: The Fellowship of the Ring',
    2001,
    'Fantasy Adventure',
  ],
  [
    'tt0241527',
    671,
    'Harry Potter and the Philosopher’s Stone',
    2001,
    'Fantasy Adventure Family',
  ],
  ['tt0499549', 19995, 'Avatar', 2009, 'Adventure Sci-Fi'],
  ['tt1630029', 76600, 'Avatar: The Way of Water', 2022, 'Adventure Sci-Fi'],
  ['tt1392190', 76341, 'Mad Max: Fury Road', 2015, 'Action Adventure'],
  ['tt1160419', 438631, 'Dune', 2021, 'Sci-Fi Adventure'],
  [
    'tt6718170',
    502356,
    'The Super Mario Bros. Movie',
    2023,
    'Comedy Animation Family',
  ],
  ['tt1684562', 746036, 'The Fall Guy', 2024, 'Comedy Action Romance'],
  ['tt6263850', 533535, 'Deadpool & Wolverine', 2024, 'Comedy Action Sci-Fi'],
  ['tt11315808', 889737, 'Joker: Folie à Deux', 2024, 'Crime Music Drama'],
  [
    'tt9603212',
    575265,
    'Mission: Impossible – The Final Reckoning',
    2025,
    'Action Thriller',
  ],
  ['tt5950044', 1061474, 'Superman', 2025, 'Action Sci-Fi'],
  ['tt31193180', 1233413, 'Sinners', 2025, 'Horror Thriller'],
  ['tt16311594', 911430, 'F1 The Movie', 2025, 'Drama Action Sport'],
].map(([id, number, name, year, genres, poster, runtime, description]) => ({
  id,
  tmdb: Math.abs(number),
  type: number < 0 ? 'series' : 'movie',
  name,
  year,
  genres: genres.split(' '),
  poster: poster && 'https://image.tmdb.org/t/p/w500/' + poster + '.jpg',
  runtime,
  description,
}));

// Downloads are explicit, per-title or per-episode file mappings. Never derive
// file links from a player's iframe or from untrusted catalogue metadata.
const openFilms = [
  [
    'tt1254207',
    'Big Buck Bunny',
    2008,
    'Animation Comedy',
    '10 min',
    'A gentle rabbit fights back against three forest bullies.',
    '8/88/Big_Buck_Bunny_alt.webm',
    '720p',
    '88.9 MB',
    'Blender Foundation · peach.blender.org',
    '3.0',
  ],
  [
    'tt2285752',
    'Tears of Steel',
    2012,
    'Sci-Fi Action',
    '12 min',
    'Two people revisit a moment from their past to try to avert a robot apocalypse.',
    'c/cb/Tears_of_Steel_1080p.webm',
    '1920 × 800',
    '545 MB',
    'Blender Foundation · mango.blender.org',
    '3.0',
  ],
  [
    'tt0807840',
    'Elephants Dream',
    2006,
    'Animation Sci-Fi',
    '11 min',
    'Two travellers explore the inner workings of a vast machine.',
    'a/a2/Elephants_Dream_(2006).webm',
    '1080p',
    '801 MB',
    'Blender Foundation / Netherlands Media Art Institute · elephantsdream.org',
    '2.5',
  ],
  [
    'tt1727587',
    'Sintel',
    2010,
    'Animation Fantasy',
    '15 min',
    'A young wanderer crosses a frozen wilderness to find a dragon she once rescued.',
    'f/f1/Sintel_movie_4K.webm',
    '4K',
    '3.26 GB',
    'Blender Foundation · durian.blender.org',
    '3.0',
  ],
];
const downloadable = new Map();
for (const [
  id,
  name,
  year,
  genres,
  runtime,
  description,
  path,
  quality,
  size,
  credit,
  license,
] of openFilms) {
  const film = {
    id,
    name,
    year,
    genres: genres.split(' '),
    type: 'movie',
    runtime,
    description,
  };
  picks.push(film);
  downloadable.set(id, {
    url: 'https://upload.wikimedia.org/wikipedia/commons/' + path,
    page: 'https://commons.wikimedia.org/wiki/File:' + path.split('/').pop(),
    quality,
    size,
    credit,
    license,
  });
}
function downloadFor(t, season = 1, episode = 1) {
  return downloadable.get(
    t.type === 'series' ? [t.id, season, episode].join(':') : t.id,
  );
}

function normalize(value) {
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/\p{Mark}/gu, '')
    .replace(/[^\p{Letter}\p{Number}]/gu, '');
}

// Optimal string alignment distance includes swapped neighbouring letters.
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i),
    prev;
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        next[j] = Math.min(next[j], prev[j - 2] + 1);
    }
    prev = row;
    row = next;
  }
  return row[b.length];
}
function ranked(items, term) {
  const q = normalize(term);
  if (!q) return [];
  const limit = q.length < 3 ? 0 : Math.min(4, Math.ceil(q.length / 4));
  return items
    .map((t) => {
      const name = normalize(t.name);
      if (name === q) return [t, -3];
      if (name.startsWith(q)) return [t, -2];
      if (name.includes(q)) return [t, -1];
      if (!limit) return [t, Infinity];
      const words = t.name.split(/\s+/).map(normalize);
      const candidates = [name, name.slice(0, q.length)];
      for (let i = 0; i < words.length; i++) {
        let phrase = '';
        for (
          let j = i;
          j < words.length && phrase.length <= q.length + limit;
          j++
        ) {
          phrase += words[j];
          if (Math.abs(phrase.length - q.length) <= limit)
            candidates.push(phrase);
        }
      }
      const score = Math.min(
        ...candidates
          .filter((a) => Math.abs(a.length - q.length) <= limit)
          .map((a) => distance(q, a)),
      );
      return [t, score];
    })
    .filter(([, score]) => score <= limit)
    .sort((a, b) => a[1] - b[1])
    .map(([t]) => t);
}

function playerURL(t, season = 1, episode = 1, seconds = 0) {
  if (!Number.isSafeInteger(t.tmdb) || t.tmdb < 1)
    throw Error('Missing TMDB ID');
  const tv = t.type === 'series';
  const url = new URL(
    'https://vidy.st/' +
      (tv ? 'tv/' : 'movie/') +
      t.tmdb +
      (tv ? '/' + season + '/' + episode : ''),
  );
  url.searchParams.set('color', 'C4A7FF');
  url.searchParams.set('autoplay', 'true');
  if (seconds > 0) url.searchParams.set('progress', Math.floor(seconds));
  return url.href;
}

function readProgress(event, source) {
  if (
    !source ||
    event.source !== source ||
    !['https://vidy.st', 'https://www.vidy.st'].includes(event.origin) ||
    typeof event.data !== 'string'
  )
    return;
  try {
    const msg = JSON.parse(event.data);
    const d = msg.type === 'PLAYER_EVENT' && msg.data?.event ? msg.data : msg;
    if (!['play', 'pause', 'timeupdate', 'ended'].includes(d.event)) return;
    if (
      d.event !== 'ended' &&
      (!Number.isFinite(d.currentTime) || d.currentTime < 0)
    )
      return;
    return {
      ended: d.event === 'ended',
      time: d.currentTime || 0,
      duration: Number.isFinite(d.duration) && d.duration > 0 ? d.duration : 0,
    };
  } catch {
    return;
  }
}
if (typeof module !== 'undefined')
  module.exports = { picks, ranked, playerURL, readProgress, downloadFor };
