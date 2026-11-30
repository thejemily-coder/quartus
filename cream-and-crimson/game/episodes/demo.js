/* ENGINE TEST EPISODE — placeholder content only. Exercises every block type.
   Loaded only with ?demo=1 (save slot "demo"); not part of the release manifest. */
CC.registerEpisode({
  id: 'demo', season: 0, number: 0,
  title: 'Demo Reel', subtitle: 'An engine test. Placeholder words, real machinery.',
  airDate: '2009-08-20',
  era: { phone: 'iphone3gs', social: 'fb2009', phones: { caroline: 'blackberry', danny: 'razr' } },
  previously: [
    'Placeholder recap: a boy from somewhere else arrives in Bloomington.',
    { cond: 'true', text: 'Conditional recap line: this one only plays when its condition is true.' },
    { cond: 'false', text: 'You should never see this line.' }
  ],
  castIntro: ['wes', 'caroline', 'danny'],
  cast: {
    wes: { name: 'Wes Kincaid', role: 'Freshman · Briscoe 4', bio: 'Placeholder bio. Our lead. Arrives with one duffel bag and a temper he keeps folded.' },
    caroline: { name: 'Caroline Ashby', role: 'Sophomore · Kappa pledge', bio: 'Placeholder bio. Knows everyone, lets almost no one know her.' },
    danny: { name: 'Danny Okafor', role: 'Roommate', bio: 'Placeholder bio. Owns a RAZR out of principle.' },
    mom: { name: 'Mom', role: 'Carmel, Indiana', bio: 'Placeholder.' },
    mara: { name: 'Mara Quinn' }, mom_danny: { name: 'Mom' }, tyler: { name: 'Tyler Briggs' }, beth: { name: 'Beth Lindqvist' }
  },
  start: 'cold_open',
  scenes: {
    cold_open: {
      title: 'Cold Open', location: 'Briscoe Quad, 4th floor', time: 'Thu Aug 20, 2009 · 2:14 PM', pov: 'wes', heat: 1,
      blocks: [
        { t: 'card', kind: 'act', text: 'Cold Open' },
        { t: 'p', text: 'This is a *placeholder* paragraph. The room is cinder block painted the colour of old milk, and the window unit is losing an argument with August.' },
        { t: 'p', text: 'A second paragraph with **bold** text and an interpolation: you have {{s["wes.temper"]}} temper and the roommate is called {{f.roommateName || "nobody yet"}}.' },
        { t: 'set', fx: { stat: { 'wes.temper': 2 }, flag: { roommateName: 'Danny', 'name.dormGirl': 'Lily' } } },
        { t: 'p', text: 'After a silent set block: temper is now {{s["wes.temper"]}}, the roommate is {{f.roommateName}}, and the girl down the hall is {{name.dormGirl}}.' },
        { t: 'beat', text: 'Then the phone buzzes.' },
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'danny', items: [
          { from: 'danny', text: 'yo is this wes. its danny ur roommate', time: '2:14 PM' },
          { from: 'danny', text: 'r u here yet or do i get the good bed' },
          { from: 'wes', text: 'parking now' },
          { from: 'danny', text: 'too late. good bed is mine' }
        ] },
        { t: 'choice', id: 'demo_reply', style: 'phone', prompt: 'Reply to Danny', options: [
          { tag: 'Joke', text: 'Enjoy it. I snore like a leaf blower.', fx: { stat: { 'danny.bond': 1 }, log: 'Joked with Danny about the bed.' }, hint: 'Danny likes you already.' },
          { tag: 'Push back', text: 'Not how this works, man.', fx: { stat: { 'danny.bond': -1, 'wes.temper': 1 }, log: 'Pushed back on Danny over the bed.' } },
          { tag: 'Truth', text: 'Honestly I just want to sleep for a week.', cond: 'false', lockedHint: 'Locked option demo: Wes isn’t there yet.' }
        ] },
        { t: 'p', text: 'Inline reaction lands here. Danny bond: {{s["danny.bond"]}}.' },
        { t: 'choice', id: 'demo_hall', prompt: 'A girl in a cardigan is holding the stairwell door with her hip.', options: [
          { tag: 'Flirt', text: '"You always this helpful, or just to strangers?"', fx: { stat: { 'caroline.tension': 2 }, flag: { metCaroline: true }, log: 'Flirted with Caroline at the stairwell.' }, hint: 'Caroline will remember that.',
            blocks: [
              { t: 'p', text: 'Inline option blocks: she tilts her head. "Only the ones carrying lamps."' },
              { t: 'beat', text: 'She lets the door go.' }
            ], then: 'cutaway' },
          { tag: 'Deflect', text: 'Nod. Keep walking.', fx: { stat: { 'caroline.bond': -1 }, log: 'Walked past Caroline.' }, goto: 'cutaway' },
          { tag: 'Truth', text: '"I have no idea where I am."', fx: { stat: { 'caroline.trust': 1 }, flag: { metCaroline: true }, log: 'Admitted to Caroline that he was lost.' } }
        ] },
        { t: 'p', text: 'Fallthrough option (no goto/then/blocks) continues after the choice block. Then the scene `next` takes over.' }
      ],
      next: 'cutaway'
    },
    cutaway: {
      title: 'Kappa house, upstairs', location: 'Kappa Kappa Gamma, Third Street', time: 'Thu Aug 20, 2009 · 4:40 PM', pov: 'caroline',
      blocks: [
        { t: 'p', text: 'Cutaway placeholder. The room smells like hairspray and a candle called something like *Autumn Ambition*.' },
        { t: 'if', cond: 'has("metCaroline")', then: [
          { t: 'p', text: 'IF/THEN branch: she is still thinking about the boy with the lamp.' }
        ], else: [
          { t: 'p', text: 'IF/ELSE branch: she has already forgotten the boy in the stairwell.' }
        ] },
        { t: 'phone', app: 'bbm', owner: 'caroline', thread: 'mara', items: [
          { from: 'mara', text: 'did u see the new freshmen on 4' },
          { from: 'caroline', text: 'saw one. carrying a lamp like it owed him money' },
          { from: 'mara', text: 'LOL cute or no' },
          { from: 'caroline', text: 'no comment' }
        ] },
        { t: 'phone', app: 'sms', owner: 'danny', thread: 'mom_danny', items: [
          { from: 'mom_danny', text: 'DID YOU EAT' },
          { from: 'danny', text: 'yes mom' }
        ] }
      ],
      next: 'night'
    },
    night: {
      title: 'First night', location: 'Briscoe 4 · Room 412', time: 'Thu Aug 20, 2009 · 11:52 PM', pov: 'wes',
      blocks: [
        { t: 'card', kind: 'time', text: 'Later that night' },
        { t: 'phone', app: 'fb', items: [
          { kind: 'friend', from: 'wes', to: 'danny', time: 'about an hour ago' },
          { kind: 'status', from: 'caroline', text: 'is officially done with rush week. send coffee.', time: '42 minutes ago', likes: ['mara', 'danny', 'tyler', 'beth'], comments: [ { from: 'mara', text: 'proud of u!!', time: '30 minutes ago' } ] },
          { kind: 'relationship', from: 'mara', to: 'tyler', status: 'in a relationship', time: '12 minutes ago', likes: ['caroline'] },
          { kind: 'post', from: 'mom', to: 'wes', text: 'Call me when you get settled honey. Love, Mom', time: '3 minutes ago' }
        ] },
        { t: 'phone', app: 'call', owner: 'wes', thread: 'mom', items: [
          { from: 'mom', text: 'Placeholder call line. Did you find the extra sheets I packed?' },
          { from: 'wes', text: 'Yeah, Mom. I found them.' },
          { from: 'mom', text: 'Okay. I love you. Go be somebody.' }
        ] },
        { t: 'set', fx: { fb: { status: 'Wes Kincaid is in Bloomington.' } } },
        { t: 'phone', app: 'sms', owner: 'wes', thread: 'caroline', quiet: true, items: [
          { from: 'caroline', text: 'quiet text demo: this one arrives without opening the phone. check the badge.' }
        ] },
        { t: 'choice', id: 'demo_last', prompt: 'Last choice of the demo.', options: [
          { tag: 'Walk away', text: 'Turn the phone face-down and sleep.', fx: { setStat: { 'wes.grades': 1 }, log: 'Went to bed early on night one.' } },
          { tag: 'Flirt', text: 'Text Caroline back.', cond: 'has("metCaroline")', lockedHint: 'You never got her number.', fx: { stat: { 'caroline.tension': 1 }, log: 'Texted Caroline back at midnight.' }, hint: 'Caroline will remember that.' },
          { tag: 'Chosen check', text: 'This option only shows if you flirted earlier.', cond: 'chose("demo_hall", 0)', fx: { log: 'Tested chose().' } }
        ] },
        { t: 'goto', scene: 'tag' }
      ]
    },
    tag: {
      location: 'Briscoe 4 · Room 412', time: 'Fri Aug 21, 2009 · 7:03 AM', pov: 'wes',
      blocks: [
        { t: 'p', text: 'Goto landed here. Morning. The good bed is, in fact, the good bed.' },
        { t: 'end', summary: 'Demo complete: every block type ran. Temper ended at {{s["wes.temper"]}}.' }
      ]
    }
  }
});
