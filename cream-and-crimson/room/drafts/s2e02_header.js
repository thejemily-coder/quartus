HEADER({
  id: 's2e02', season: 2, number: 2,
  // Public title per the beat sheet §0, season2_bible S2.25 / S2.53 and season2_shape_PUBLIC.md: "Dead Week".
  // S2E01's end card already promised the player *Next: "Dead Week."* "Saturnalia" is the sealed working title
  // (it is the name of the Friday party on the page, and appears in the end-card summary; never as the episode title).
  title: 'Dead Week', subtitle: 'In abeyance.',
  airDate: '2009-12-07',
  // phones: s2e01's map unchanged, plus brick (his LG; the `burner` scene shows its G thread, owner brick).
  // Wes's threads carry: Dani (5), CORRECTIONS DESK, mom (Ellen signs MOM), dad (call; Teddy on Jim's cell).
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr', marcus: 'razr', connor: 'razr', ellen: 'razr',
                   brick: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry', audra: 'blackberry', jim: 'blackberry', maggie: 'blackberry',
                   bitsy: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs' } },
  // Recap: written for the canon save only (STANDING RULE; plain entries, no conditionals on earlier choices).
  // Eight lines of S2E01 and one of S1E09 (question nine, which the player needs on Monday morning; beat sheet §0).
  // Every quote checked against s2e01_canon_digest.md / s1e09_canon_digest.md. Nothing sealed: no aid letter,
  // no Whitney pad, no Mrs. Carrow, no frame, no 773, no "Bird." The key is what the player saw in cut_send; it names
  // nobody and nothing sent.
  previously: [
    'Monday, the front desk. “Sign here. And here. And here, for security.” Two Saturdays went on the calendar: the nineteenth at your mother’s, the twenty-sixth in Merrillville. “Family only. Which you ain’t, yet.” You said: “Yes. Both. Put me down for the baccalà.”',
    'Colin Ambrose keeps a bank blotter with October 26 circled and a pencil tick for every day since. You told him June had been offered, for paper that wasn’t yours, and that you had said no. “So it’s Christmas.”',
    'In November you ticked *No* on question nine of the national’s form, with your mother breathing on the line. Behind the house, Brick showed you a text from across the street: “your nationals. do they read what they get?” He had answered: “nobody’s read a question nine since they wrote it. waste of a stamp.” Tack: “Then you better be right about Ohio.”',
    'Wells, nine o’clock, three chairs. “The desk notes an item went unanswered.” You said: “That’s mine. I should have. I’m sorry.” She said: “Don’t.” At 11:57 the desk counted its teeth. You sent: “Received.”',
    'You walked Sully to Student Health and waited two hours in a plastic chair. He came out diagnosed with December. A man was short with Ruth Ann Yoder, twice, and you said one sentence. “I had it. But I noticed.” Hannah Reyes, on her ten: “Marcus and I are done. Don’t make a face.”',
    'Thursday, the gym steps. Reid Halloran, jogging: “It’s still good through Friday. Is it a bet?” You sent one back by him. “Tell him it was no in November and it’s no in December.”',
    'Dani told a dean the size of the hole in her binder. A preliminary inquiry is open; nothing before finals. The night before, counting your mother’s house on her fingers, a fourth finger came halfway up. “The fourth’s mine. I’m still counting it.”',
    'Saturday. Fifteen hundred women in black coats walked nineteen houses. One coat was camel, and it went the whole length of your porch with its eyes on the concrete. You told Dani which one, and why you were looking. “’Course she did. I’d have *waved.*”',
    'Sunday night, on the back of her hand, in pen: *SAT.* and *19.* “Your ma’s. Nine chairs.” “Ten.” Somewhere you were not, at one minute to midnight on Friday, a man in a tuxedo had pressed one key.'
  ],
  // No new character is introduced at the cold open. Unlocked in scene, not by castIntro: purvis (colin_room, `set`
  // fx.cast). His header entry repeats the scene's dossier word for word so the name resolves everywhere.
  // Not given a dossier [SEALED-adjacent]: the girl in the yellow scarf (cut_quiet / wells_nine).
  castIntro: [],
  cast: {
    // ---- new this episode (unlocked in colin_room) ----
    purvis:    { name: 'Dale Purvis', role: 'Director of Risk Management · Phi Lambda Nu National, Columbus',
                 bio: 'A voice on a speakerphone. Very nice about it.' },

    // ---- existing characters: updated with what the player learned in S2E01 (the canon save). Nothing from S2E02. ----
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a camel coat, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend; Reid calls her “Care.” Writes briefs for the Indiana Daily Student, no byline. Runs the Tuesday study room at Wells off a clipboard: *Kincaid, W. (+2).* Moved it to nine o’clock for West Point, with a dagger to a footnote that does not exist. Told an apology “Don’t”: the item was not a question, and the desk does not take those. Would rather have a tooth out than answer nineteen times what she is studying; the desk has thirty-two. Walked nineteen houses in the one coat on the block that was not black, and past a certain porch with her eyes on the concrete. Her own foolish rule: one is not permitted to be seen changing into flats. In public: “Kincaid.”' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk',
                 bio: 'From Merrillville, up in the Region: a bi-level off exit 253 with a Mary in the yard, a nonna who says “He eats,” and a father who has decided Wes is discreet. Works doubles at the front desk in Wes’s crimson KELLEY lanyard, with the brass key to a guest binder that now locks. In a relationship with Wes Kincaid since October 15. Signs him up for things, for security: a flu shot, three slips, the twenty-sixth in Merrillville (“Family only. Which you ain’t, yet”). Told an associate dean the size of the hole in her binder, and that her boyfriend is a pledge on four. “I ain’t a porch, Carmel. Put it down.” Counted his mother’s house on her fingers and kept the fourth. On the back of her hand: *SAT. 19.* “Ten.”' },
    hannah:    { name: 'Hannah Reyes', role: 'Freshman · Forest Quad',
                 bio: 'From Carmel. Wes’s girlfriend from sophomore fall until a dock in July. Nursing; runs at six; takes a pulse without asking. Cited for calling 911 for Paige Lindner; a diversion, a fee and a Saturday class. Starts EMT in January. Works the flu clinic with crackers in her pocket. Ended it with Marcus Hale the Sunday of Thanksgiving, by phone: “Don’t make a face. It was a clean break.” “I’m tired. That’s the honest one. I’m not sad.” “Thanks for asking it like a question.” Likes Dani’s albums.' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate, from Indianapolis; a walk-on. Treadmill test: *most likely benign.* On the end of the bench in a gray sweatsuit, under orders, “resting it.” Shoots free throws at six in the morning, flat-footed: forty-four of fifty. A tilt table on Tuesday, December 8; Wes is driving. Prays for the floor by name. His mother’s sweet potato pie won in Carmel, unanimously.' },
    sully:     { name: 'Brendan “Sully” Sullivan', role: 'Freshman · Briscoe 4 · Phi Lambda Nu pledge',
                 bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, a scar through one eyebrow, a knee brace worn like a decoration, the Sox hat. Four sisters; a father who is a sergeant. Went across Jordan alone for the letters in November. Back at chapter, too bright, whistling Brick’s whistle. Missed his Student Health slot; Wes walked him over and waited two hours in the chair. Came out with a pamphlet: “I’ve been diagnosed with December.” Calls a staircase like a horse race. “Double knot. I got four sisters.”' },
    colin:     { name: 'Colin Ambrose', role: 'Phi Lambda Nu · Senior',
                 bio: 'Tweed blazer over a T-shirt; refers to himself as the chair and runs chapter with a croquet mallet. Knows JRD Holdings is a suite at Halloran Development. Keeps a bank blotter calendar with October 26 circled and a pencil tick for every day since; the clean squares run to Christmas. Was told, after the fact, that June had been offered for paper that wasn’t Wes’s, and refused. “You’re apologizing for the order of operations. Noted. Accepted.” “So it’s Christmas.” “Every institution worth belonging to is one bad semester from bankruptcy.” Texts like a telegram.' },
    tack:      { name: 'Lyle Tackett', role: 'Phi Lambda Nu · Senior',
                 bio: 'Twenty-four, Army, with eastern Kentucky in his voice and a University of Kentucky cap on his head. Has a daughter, Kaylee, four, in Clarksville. Calls Wes “Catcher.” Took the cap off for a president on a thirteen-inch set in the bunker. “I was eighteen. Bobby was nineteen. That’s all I got.” On Reid Halloran, carrying Wes’s answer: “He’ll carry it. Golden retrievers do.” “Door’ll be shut. It ain’t locked.” Holding what Brick told him until January.' },
    brick:     { name: 'Brick', role: 'Phi Lambda Nu · Pledge educator',
                 bio: 'Wide, friendly, with a whistle on a lanyard and a left ear like a dried apricot. Runs the cleanest pledge program in the Big Ten. Told Tack about 2007 himself, in forty seconds. Still has the LG with a G in it, and showed Wes the thread: asked whether the national reads what it gets, he answered *nobody’s read a question nine since they wrote it.* “I’m steering what I can reach.” “Nothing all week. I don’t like nothing.”' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Jogs the SRSC steps in a green quarter-zip with a gold boar on it. Carried a message from G to Wes, “still good through Friday,” and Wes’s answer back, and asked if it was a bet: “I feel like I just carried something through customs.” Gave Wes two fingers off the bus rail on the way to the Boar’s Head. “Tell Isaiah he’s got a section.”' },
    strickland:{ name: 'Garrett Strickland', role: 'Zeta Chi · President',
                 bio: 'Flag pin on a fleece; handsome the way a brochure is. Calls Wes “Wes,” and “Wesley” when he means it. His nose is a different shape since November. Lit a fire in a trophy room, offered terms, was told “No,” and pocketed the list. Sent word through Reid Halloran that it was still good through Friday. Heard back, through the same boy, that it was no in November and no in December. “Then I owe him a drink.”' },
    owen:      { name: 'Owen Renner', role: 'Freshman · Briscoe 3 · Batesville · Zeta Chi pledge',
                 bio: 'Freckled, with a laugh that gets there before he does. His father was a Zeta and died when Owen was fourteen. Remembers up to nine, and then the blue, and then a sprinkler. Was told about a trophy room after the fact: “You said no. For me. But you said it. You didn’t ask me.” Back in Briscoe with a ten-speed on the third-floor rail. “Kincaid.” “Owen.” “It’s not January.”' },
    ruthann:   { name: 'Ruth Ann Yoder', role: 'Freshman · Read Center · Caroline’s roommate',
                 bio: 'From LaGrange County. Nursing; works the flu clinic with her finger on the list. Cannot tell a lie and can tell when she hears one. Her grandmother died the first week of November. Told a man twice; Wes said one sentence. “I had it. But I noticed.” Sat with him in the lobby while he waited: “Most people wait at a thing. You wait for it.” Ironed her own collar twice, going nowhere.' },
    lincoln:   { name: 'Lincoln Zhou', role: 'Freshman · Briscoe 4',
                 bio: 'Arrived with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS. Sits the third chair at the Tuesday study room and has asked the desk forty questions. Kept the Nikon D90: forty dollars a month from January, in front of a witness. Photographed a dagger to a footnote that does not exist. On the porch on Saturdays as a guest. Scores the floor’s jokes aloud. “She laughed. I have it in writing.”' },
    immy:      { name: 'Immy Daugherty', role: 'Sophomore · Lowell’s seminar',
                 bio: 'Imogen. Twenty, from Madison, down on the river. A thermos, a cardigan gone at one elbow, hair she cuts herself, and a pencil she keeps patting for. Read Wes’s footnotes and has notes. Beat him on Smorgoni, narrowly: “Your witness is in the sleigh.” “I asked for the snow.” He has until the seventeenth to find a man still standing in it.' },
    tanner:    { name: 'Tanner Hollis', role: 'Freshman · Briscoe 4 · Zeta Chi pledge',
                 bio: 'From Evansville. Shakes hands like a candidate and carries a pocket Constitution. Said, unasked: “I didn’t sign anybody.” Squares Sully’s wastebasket when nobody is looking. Stood in the lounge door with an empty laundry basket and his mouth open, and was told, without Sully turning round, “In or out, Evansville. You’re letting the heat out.” “Night, y’all.”' },
    teddy:     { name: 'Teddy Kincaid', role: 'Brother · 11 · Carmel',
                 bio: 'Youngest Kincaid. Knows every IU roster back to 1976 and will do the ’87 bench by minutes played. Made a sign for a DNP anyway, in the good markers: *BOOKER… DNP = DID NOT PANIC,* the letters outlined twice.' },
    okafor:    { name: 'Mrs. Okafor', role: 'Residential Programs · Dani’s supervisor',
                 bio: 'Runs the Center desk staff from an office with one window onto the loading dock. Reading glasses on a chain. Put the guest binder behind a lock and gave Dani the key. Sat in her coat in a dean’s office, which was a statement. “I would like it noted in writing.” “That was a good length.”' },
    nakamura:  { name: 'Associate Dean Nakamura', role: 'Office of the Dean of Students · Franklin Hall',
                 bio: 'Sixties, careful. He has learned to say everything in the passive voice, and he writes down what he is told. Has opened a preliminary inquiry into a discrepancy in a residence-hall record. Any organization named will be noticed after the term begins; nothing before finals. Asked what happens for the boy: “I don’t know yet.”' },

    // ---- phone thread / from ids used in S2E02 that are not cast ids ----
    'CORRECTIONS DESK': { name: 'CORRECTIONS DESK' },
    'Dani (5)':         { name: 'Dani (5)' },
    'Colin Ambrose':    { name: 'Colin Ambrose' },
    'Isaiah':           { name: 'Isaiah' },
    'G':                { name: 'G' },
    'Rhett Strand':     { name: 'Rhett Strand' },
    mom:                { name: 'Mom' },
    dad:                { name: 'Dad' },

    // ---- S1 phone-only ids, repeated so old threads keep their names when earlier episodes are not loaded ----
    'Wes':              { name: 'Wes' },
    'Lincoln':          { name: 'Lincoln' },
    'Julie Renner':     { name: 'Julie Renner' },
    'Owen Renner':      { name: 'Owen Renner' },
    'Home':             { name: 'Home' },
    '317 · not saved':  { name: '317 · not saved' },
    '317':              { name: '317' },
    'Brick':            { name: 'Brick' },
    'Dane Loomis':      { name: 'Dane Loomis' },
    'Pledge class':     { name: 'Pledge class' },
    'Hannah Reyes':     { name: 'Hannah Reyes' },
    '(317) 555-0109':   { name: '(317) 555-0109' },
    '(317) 555-0172':   { name: '(317) 555-0172' },
    '(847) 555-0142':   { name: '(847) 555-0142' },
    'Briscoe 4':        { name: 'Briscoe 4' },
    'Zeta Chi':         { name: 'Zeta Chi' },
    'Jason Park':       { name: 'Jason Park' },
    'Megan Dwyer':      { name: 'Megan Dwyer' },
    'Pat Gallagher':    { name: 'Pat Gallagher' },
    '(219) 555-0148':   { name: '(219) 555-0148' },
    kyle_brandt:        { name: 'Kyle Brandt' },
    nyt:                { name: 'NYTimes.com' },
    reid_dad:           { name: 'Dad' },
    'Gina Castellano':  { name: 'Gina Castellano' }
  },
  start: 'cold_open',
  order: ['cold_open','colin_room','chapter_fourteen','tilt','wells_nine',
          'dani_wed','ice_walk','oslo_tanner','cut_quiet',
          'saturnalia','cut_song','sully_down','kincaids_am','kentucky','after_game','burner','dani_sun',
          'cut_mon']
});
