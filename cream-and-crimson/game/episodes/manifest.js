/* Cream & Crimson — release manifest.
   One entry per aired episode, in airing order. The engine loads episodes/<file> on demand.
   Fields: id, season, number, title, airDate (in-world), file (default <id>.js), v (cache-bust, optional),
   hidden:true (only listed when the page is opened with ?demo=1).
   The engine-test episode (demo.js) is NOT listed here; it is injected only with ?demo=1 (save slot "demo"). */
CC.manifest([
  { id: 's1e01', season: 1, number: 1, title: 'Off the Record', airDate: '2009-08-26', file: 's1e01.js' },
  { id: 's1e02', season: 1, number: 2, title: 'Citation Needed', airDate: '2009-08-27', file: 's1e02.js' },
  { id: 's1e03', season: 1, number: 3, title: 'Rush', airDate: '2009-09-11', file: 's1e03.js' },
  { id: 's1e04', season: 1, number: 4, title: 'Copenhagen', airDate: '2009-10-01', file: 's1e04.js' },
  { id: 's1e05', season: 1, number: 5, title: 'Forty Minutes', airDate: '2009-10-06', file: 's1e05.js' },
  { id: 's1e06', season: 1, number: 6, title: 'Hysteria', airDate: '2009-10-10', file: 's1e06.js' },
  { id: 's1e07', season: 1, number: 7, title: 'Thriller', airDate: '2009-10-19', file: 's1e07.js' },
  { id: 's1e08', season: 1, number: 8, title: 'Watch Check', airDate: '2009-11-02', file: 's1e08.js' },
  { id: 's1e09', season: 1, number: 9, title: 'For the Kids', airDate: '2009-11-09', file: 's1e09.js' },
  { id: 's1e10', season: 1, number: 10, title: 'The Bucket', airDate: '2009-11-16', file: 's1e10.js' },
  { id: 's2e01', season: 2, number: 1, title: 'Back', airDate: '2009-11-30', file: 's2e01.js' },
  { id: 's2e02', season: 2, number: 2, title: 'Dead Week', airDate: '2009-12-07', file: 's2e02.js' },
  { id: 's2e03', season: 2, number: 3, title: 'Finals', airDate: '2009-12-14', file: 's2e03.js' },
  { id: 's2e04', season: 2, number: 4, title: 'The Nineteenth', airDate: '2009-12-16', file: 's2e04.js' },
  { id: 's2e05', season: 2, number: 5, title: 'Home', airDate: '2009-12-20', file: 's2e05.js' },
  { id: 's2e06', season: 2, number: 6, title: 'Christmas', airDate: '2009-12-24', file: 's2e06.js' },
  { id: 's2e07', season: 2, number: 7, title: 'New Year\u2019s', airDate: '2009-12-29', file: 's2e07.js' },
  { id: 's2e08', season: 2, number: 8, title: 'First Snow', airDate: '2010-01-03', file: 's2e08.js' },
  { id: 's3e01', season: 3, number: 1, title: 'Bid Day', airDate: '2010-01-11', file: 's3e01.js' },
  { id: 's3e02', season: 3, number: 2, title: 'Scoreboard', airDate: '2010-01-15', file: 's3e02.js' },
  { id: 's3e03', season: 3, number: 3, title: 'Statement', airDate: '2010-01-19', file: 's3e03.js' },
  { id: 's3e04', season: 3, number: 4, title: 'In the Room', airDate: '2010-01-25', file: 's3e04.js' },
  { id: 's3e05', season: 3, number: 5, title: 'Worth It', airDate: '2010-02-01', file: 's3e05.js' },
  { id: 's3e06', season: 3, number: 6, title: 'Forty-Four', airDate: '2010-02-07', file: 's3e06.js' },
  { id: 's3e07', season: 3, number: 7, title: 'Macaroni', airDate: '2010-02-11', file: 's3e07.js' },
  { id: 's3e08', season: 3, number: 8, title: 'Brother', airDate: '2010-02-16', file: 's3e08.js' },
  { id: 's3e09', season: 3, number: 9, title: 'History', airDate: '2010-02-22', file: 's3e09.js' },
  { id: 's3e10', season: 3, number: 10, title: 'Coat Hook', airDate: '2010-03-01', file: 's3e10.js' },
  { id: 's4e01', season: 4, number: 1, title: 'Birthday Part Two', airDate: '2010-03-10', file: 's4e01.js' },
  { id: 's4e02', season: 4, number: 2, title: 'Panhandle', airDate: '2010-03-13', file: 's4e02.js' },
  { id: 's4e03', season: 4, number: 3, title: 'Dreams', airDate: '2010-03-22', file: 's4e03.js' },
  { id: 's4e04', season: 4, number: 4, title: 'Steps', airDate: '2010-03-27', file: 's4e04.js' }
]);
