/* Cream & Crimson — release manifest.
   One entry per aired episode, in airing order. The engine loads episodes/<file> on demand.
   Fields: id, season, number, title, airDate (in-world), file (default <id>.js), v (cache-bust, optional),
   hidden:true (only listed when the page is opened with ?demo=1).
   The engine-test episode (demo.js) is NOT listed here; it is injected only with ?demo=1 (save slot "demo"). */
CC.manifest([
  { id: 's1e01', season: 1, number: 1, title: 'Off the Record', airDate: '2009-08-26', file: 's1e01.js' },
  { id: 's1e02', season: 1, number: 2, title: 'Citation Needed', airDate: '2009-08-27', file: 's1e02.js' }
]);
