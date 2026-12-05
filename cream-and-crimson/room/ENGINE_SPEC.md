# Cream & Crimson — Engine & Episode Format Spec (v1)

Single contract shared by the engine builder and every episode writer.

## Files
```
cream-and-crimson/
  game/index.html            # engine + UI shell (published as the Artifact page)
  game/episodes/manifest.js  # CC.manifest([...]) list of released episodes
  game/episodes/s1e01.js     # one file per episode: CC.registerEpisode({...})
  room/...                   # writers' room working docs (never published)
```
Episode files load via `<script src="episodes/manifest.js">` then the engine injects `<script src="episodes/<id>.js">` on demand.

## Episode object
```js
CC.registerEpisode({
  id: 's1e01', season: 1, number: 1,
  title: 'Pilot', subtitle: 'optional tagline',
  airDate: '2009-08-20',              // in-world start date, drives phone/social era
  era: { phone: 'iphone3gs', social: 'fb2009' },   // UI skins, see Era below
  previously: ['short recap line', ...],            // optional; may be conditional via {cond,text}
  castIntro: ['wes','caroline', ...],               // new characters this episode (dossier unlock)
  start: 'cold_open',
  scenes: { <sceneId>: Scene, ... }
})
```

## Scene
```js
{ title: 'Cold Open', location: 'Briscoe Quad, 4th floor', time: 'Thu Aug 20, 2009 · 2:14 PM',
  pov: 'wes' | 'caroline' | '<charId>' | 'ensemble',   // cutaways are pov != 'wes' (styled differently)
  heat: 0-5 (optional, for content pacing metadata),
  blocks: [Block, ...],
  next: '<sceneId>' }      // used if blocks don't end in choice/goto/end
```

## Blocks
| t | fields | meaning |
|---|---|---|
| `p` | `text` | prose paragraph. Inline: `*italic*`, `**bold**`, `{{expr}}` interpolation (e.g. `{{name.dormGirl}}`) |
| `beat` | `text` | short centered beat / pause line (e.g. "Then she laughs.") |
| `card` | `text`, `kind:'location'|'time'|'act'` | title-card interstitial (ACT TWO, etc.) |
| `if` | `cond`, `then:[...]`, `else:[...]` | conditional sub-blocks |
| `set` | `fx` (Effects) | silent state change |
| `phone` | `app:'sms'|'fb'|'call'|'bbm'|'aim'|'news'`, `thread`, `items:[{from, text, time, kind?}]`, `owner:'wes'|...` | animated phone overlay; items appended to persistent phone state |
| `choice` | `id`, `prompt?`, `options:[Option]`, `style?:'dialogue'|'phone'|'action'` | player decision. Ends block processing |
| `goto` | `scene` | jump |
| `end` | `summary?` | episode end → recap screen |

## Option
```js
{ text: 'what Wes says/does', tag: 'Flirt'|'Deflect'|'Truth'|'Push back'|'Joke'|'Walk away'|... (optional),
  cond: 'expr' (optional, hide if false), lockedHint: 'shown disabled if cond false' (optional),
  fx: Effects, goto: '<sceneId>' | blocks: [...] (inline response then continue to `then`),
  then: '<sceneId>',
  hint: 'Caroline will remember that.' (optional subtle toast),
  // phone-style choices only:
  sms: 'text actually sent' (optional; defaults to text), noSend: true (optional; a silent option, nothing is posted to the thread),
  time: '11:48 PM' (optional; stamp for the sent text; the choice block may also carry `time`; default is the scene time) }
```
Hidden-consequence choices simply have no `hint`.

## Effects
```js
{ stat: { 'caroline.bond': +2, 'wes.temper': +1, 'wes.politics': -1 }, // numeric add
  setStat: { ... },                         // numeric assign
  flag: { metCaroline: true, 'dormGirl.name': 'Lily' },  // any JSON value
  log: 'Told Caroline the truth about Carmel.',          // goes to choice history (canon log)
  fb: { status: 'Wes Kincaid is ...', post: {...} },     // optional social updates
}
```

## Expressions (`cond`, `{{}}`)
Evaluated with `stat`, `flag` (aliases `s`, `f`) in scope, plus helpers `has(flagName)`, `chose(choiceId, optionIndexOrText)`. e.g. `s['caroline.bond'] >= 3 && !f.fought`.

## Hidden stats (initial set, room may add)
`wes.temper` (heat/volatility, 0–10 in S1, 0–15 from S2), `wes.politics` (-10 progressive … +10 conservative), `wes.rep` (campus rep), `wes.grades`,
`caroline.bond`, `caroline.tension` (attraction/charge), `caroline.trust`, `<char>.bond` for any ensemble member.

## Save state
```js
{ version:1, slot:'canon', updatedAt, stats:{}, flags:{}, history:[{ep, scene, choiceId, option, tag, text, log}],
  completed:['s1e01'], current:{ep, scene, block}, phone:{threads:{}, fb:[]}, undo: <snapshot before last choice> }
```
- Persisted to artifact `db` doc `saves/<slot>` (shared; any Contributor can continue), mirrored to localStorage, and exportable as a copyable save code (`CC1:` + base64(JSON)). Import code accepted on title screen.
- **Undo**: only the most recent choice can be rewound (one snapshot).
- On episode end: history row `{ep, ended:true}`, `completed` updated, writes `saves/<slot>` and `episodeLog/<slot>__<epId>` (full choice log for that episode).

## Era skins
`phone`: `razr` | `iphone3gs` | `blackberry` (Caroline) | `iphone4` (2010) | `iphone4s` (2011, iMessage) | `iphone5` (2012). 
`social`: `fb2009` | `fb2010` | `fb2011timeline` | `instagram2010+`.
Episodes set `era`; engine swaps phone frame/skin accordingly.

## Meter caps by season (DECISIONS)
- S1: 0–10 (wes.want −5…+5).
- S2: romance meters (`caroline.*`, `dani.*`, `hannah.*`) cap at 20; all other meters cap at 15; `wes.want` −8…+8; `wes.temperFloor` 0–5 and `wes.politics` −10…+10 unchanged. Values carry over unchanged; thresholds per season2_bible.md §5.
- S3: romance meters (`caroline.bond/tension/trust`, `dani.bond/trust`, `hannah.bond/line`, `kelsey.bond/trust`) cap at 30; all other 0–N meters cap at 20; `wes.want` −12…+12 (widen at S4 planning); `wes.belief` −5…+5. Per season3_bible.md §5.
- The engine does not clamp; writers keep within caps. validate_ep.js warns when a canon run ends an episode over its cap.
