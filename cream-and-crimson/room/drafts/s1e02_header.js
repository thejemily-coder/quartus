HEADER({
  id: 's1e02', season: 1, number: 2,
  title: 'Citation Needed', subtitle: 'Two weeks. One speech.',
  airDate: '2009-08-27',
  // phones: engine supports iphone3gs | iphone4 | iphone4s | iphone5 | blackberry | razr. No Sidekick, Tracfone, enV,
  // Instinct or Storm skins: those owners fall back to the nearest frame (flip phones -> razr).
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'iphone3gs',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', lincoln: 'iphone3gs', naveen: 'iphone3gs' } },
  // Recap of the PILOT only. Keyed on pilot choices/flags so it reads right on any save; 4-8 lines on every path.
  previously: [
    'Move-in day. A futon up five flights, for a girl from the Region who calls you “Carmel.”',
    'On the Zeta Chi fire stairs: Caroline Whitlock, Reid Halloran’s girlfriend. Three guesses, and a game with rules she wrote herself. Off the record.',
    { cond: "chose('c06_guesses',0) && chose('c07_argument',0)",
      text: 'The town halls were on every channel. You told her what the people shouting wanted: “To be asked. Before, not after.”' },
    { cond: "has('citationNeeded')",
      text: 'Her guesses about you were very good. You asked her for a citation.' },
    { cond: "has('saidHeDid')",
      text: '“I hope he deserved it,” she said, about your hand. “He did.”' },
    { cond: "has('toldTeach')",
      text: 'Off the record, she asked what you wanted to be before somebody explained what was sensible. You told her: a history teacher.' },
    { cond: "has('firstCorrection')",
      text: 'Off the record, she asked what you wanted to be. You didn’t answer, so she wrote a correction about you, and you signed it.' },
    { cond: "has('wristJob')",
      text: 'You got Ruth Ann Yoder out of a bad tour with one sentence and somebody else’s name.' },
    { cond: "has('wristLine')",
      text: 'At the party you asked a Zeta, politely, to let go of a freshman’s wrist. “I’d really like us both to have a good night.”' },
    { cond: "chose('c10_texts',0)",
      text: 'Two threads at 1:25 a.m., a number and a name. You answered the number. On the landing between four and five, Dani Castellano: “Not tonight, Carmel. I want you to think about it.”' },
    { cond: "chose('c10_texts',1)",
      text: 'Two threads at 1:25 a.m., a number and a name. You answered Hannah.' },
    { cond: "chose('c10_texts',2)",
      text: 'Two threads at 1:25 a.m., a number and a name. You put the phone face-down and answered nobody.' },
    'In the Zeta Chi basement, Reid Halloran said it and Garrett Strickland wrote it down: “Get the Carmel kid. Kincaid.”'
  ],
  castIntro: ['kasia','dot','bitsy','lowell','jimmy'],
  cast: {
    // ---- new this episode ----
    kasia:     { name: 'Kasia Kowalczyk', role: 'Freshman · Kokomo',
                 bio: 'Docs, a grown-out bleach stripe, a septum ring she flips up out of sight for company, and a T-Mobile Sidekick she keeps close. Going through Kappa Rho recruitment because she promised her Babcia. Makes linocuts. “I’m from Kokomo. We just say the thing.”' },
    dot:       { name: 'Dorothy “Dot” Pemberton', role: 'House mother · Kappa Rho',
                 bio: 'Sixty-seven, house mother since 1982, IU class of ’64. Keeps the front rooms closed to freshmen till January and the kitchen open, because a kitchen is not a room, it’s a utility. Pound cake in foil, Patsy Cline on the radio, and a long memory for whose mother sat on which stool.' },
    bitsy:     { name: 'Bitsy Hargrove', role: 'President · Kappa Rho',
                 bio: 'Recruitment rules forbid her to speak to a potential new member before January. She can not-speak to one for forty minutes over pancakes, and pass the syrup.' },
    lowell:    { name: 'Dr. Adrian Lowell', role: 'History · honors seminar, Ballantine Hall',
                 bio: 'Fifties, corduroy, reading glasses on a high bald forehead. Teaches sitting on the table, stopped taking attendance in 1998, and asks one question: forces or people. He doesn’t care which you believe. He cares which you can defend until he’s bored. Then: “Cite something.”' },
    jimmy:     { name: 'Jimmy Calloway', role: 'Zeta Chi',
                 bio: 'Wears a cardigan in August. Hands out cold water nobody asked for, calls Caroline “Caro,” and keeps whatever he notices to himself.' },

    // ---- existing characters: updated where the player learned more ----
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center',
                 bio: 'From Lake Forest, Illinois. Pearls, a wax jacket in any weather, and the right word for everyone in the room. Reid Halloran’s girlfriend. Reads four newspapers. Kappa Rho has been expecting her since before she was born: her mother is a legend there.' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk',
                 bio: 'From Merrillville, up in the Region. Talks to everyone at once, works doubles at the front desk, and does not do slow. Has a neighbor down the hall, Kristen, who counts shoes, a euchre deck, and a mock-trial callout she means to win. Does not do sleepovers. Calls him “Carmel.”' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate. Hung his father’s 1986 IU practice photo before he unpacked a shirt and shoots at the SRSC before dawn, now with a rebounder. Prays for people by name, out loud, and notices when Wes is smiling at something.' },
    colin:     { name: 'Colin Ambrose', role: 'Phi Lambda Nu · Senior',
                 bio: 'Tweed blazer over a T-shirt; reads by porch light on North Jordan. Sits in the chair by the door in Dr. Lowell’s seminar, owns four copies of Carr’s *What Is History?*, and lends them out.' },
    ruthann:   { name: 'Ruth Ann Yoder', role: 'Freshman · Read Center · Caroline’s roommate',
                 bio: 'From LaGrange County, in jeans for the first time in her life. Cannot tell a lie and can tell when she hears one. Volunteers what other people would trade.' },
    bernie:    { name: 'Bernadette “Bernie” Travers', role: 'Freshman · Read Center',
                 bio: 'From Ferdinand, Indiana. Freckles, a Forest Park hoodie, and quarters counted out where they can be seen. Catholic, and keeping score for later.' },
    whitney:   { name: 'Whitney Blanton', role: 'Freshman · Read Center',
                 bio: 'From Kentucky horse country. Platinum hair, a monogrammed everything, and a laugh that switches on like a lamp. She and Caroline go back. Collects surnames.' },

    // ---- phone thread / from ids not in the pilot header ----
    mom:              { name: 'Mom' },
    'Dani (5)':       { name: 'Dani (5)' },
    'CORRECTIONS DESK': { name: 'CORRECTIONS DESK' },

    // ---- pilot phone-only ids, repeated so old threads keep their names when s1e01 is not loaded ----
    '(219) 555-0148': { name: '(219) 555-0148' },
    kyle_brandt:      { name: 'Kyle Brandt' },
    nyt:              { name: 'NYTimes.com' },
    reid_dad:         { name: 'Dad' }
  },
  start: 'cold_open',
  order: ['cold_open','lawn_debt','funeral_lounge','dani_first','cut_sunday',
          'a_language','seminar_wed','kelley_wed','cut_pyle','pyle_sidewalk','eku_night','labor_euchre','wells_night',
          'cut_read_tues','cut_desk','joint_session','vending_machine',
          'lot_game','lot_early','desk_close','tag_fifth']
});
