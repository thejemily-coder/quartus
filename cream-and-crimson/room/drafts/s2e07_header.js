HEADER({
  id: 's2e07', season: 2, number: 7,
  // Public title "New Year's": the S2E06 end card promised it (*Next: “New Year’s.”*, cut_steak), season2_shape_PUBLIC.md
  // row 7 reads "New Year's" (Dec 29 - Jan 2; "The turn of the year"), and the beat sheet §0 uses it. All three agree.
  // The sealed working title (bible §2, row E7) counts something; it is not used here, in any scene title, log, hint,
  // recap line or the END card. number: 7 (the engine labels it "S2 · E7").
  title: 'New Year’s', subtitle: 'An hour ahead.',
  airDate: '2009-12-29',
  // phones: s2e06's map, plus owen (razr; his 12:01 text in its_january). Every phone block in E7 is owned by wes:
  // CORRECTIONS DESK (Tue 5:41 AM statement; Tue 8:04 AM "Received."; Wed 12:06 AM correction; Fri 12:04 AM; Sat 7:48 PM
  // on curb:'quiet'), Ruth Ann Yoder (wroteBack:'text' only), Colin Ambrose and IMMY (FOOTNOTES) (Wed; e7m3_immy),
  // hannah (her existing thread: Thu 7:36 PM; HOME road 11:15 PM), COLE MAHLER (HOME road), OWEN RENNER (e7m5_owen),
  // CONNOR (HOME road, midnight), (847) 555-0142 (Reid, e7m6_reid), SULLY (one call, app 'call', as S1E08's calls), SULLY
  // sms (sullyAnswer:'tomorrow' only), fb (Kyle Brandt's event). The desk's calls (Wed 12:08 AM, Fri 12:05 AM) are prose.
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr', marcus: 'razr', connor: 'razr', ellen: 'razr',
                   brick: 'razr', immy: 'razr', gwen: 'razr', levi: 'razr', denny: 'razr', owen: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry', audra: 'blackberry', jim: 'blackberry', maggie: 'blackberry',
                   bitsy: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs', kyle: 'iphone3gs', kitty: 'iphone3gs', maeve: 'iphone3gs' } },
  // Recap: written for the canon save only (STANDING RULE; plain strings, no conditionals). Nine lines: eight of S2E06,
  // one of S2E04 (the Read lot, the exchange the cold open answers). Quotes checked against the assembled s2e06.js /
  // s2e04.js and their on-path branches (e6c5_1979#2, e6c4_peace#0, e6c6_jewelry#0, e6c8_door#0, monon_sat on
  // xmasNight:'said', porch_call on card:'read' / e6m11#0). Wes's knowledge only: no cutaways (no dessert, no drawer, no
  // Winnetka, no fitting, no icebox, no Louisville, no steakhouse). Nothing sealed; "not yet" is named only as "two words".
  // The 212 is every-road in maeve_post ("That night... Two hundred and twelve people liked this."), not the comments option.
  previously: [
    'Christmas Eve, the garage, past eleven. Your father told you a year: 1979, Sample Street, three blows, and a chart that said *fall.* “It worked. That’s the worst thing I know about it.” You asked: “Did anyone hold yours?” “…No.” He looked at your wrist. “I’d like to hear about whoever’s holding yours.”',
    'At the vigil, two pews ahead, three Mahlers and a coat-width of empty pew. At the sign of peace Cole Mahler held his hand out over a stranger’s shoulder, and you took it. “Kincaid.” “Mahler.” At 11:02 that night: *merry christmas. for me.* You have not answered.',
    'Christmas night, 1:10. A staircase in Lake Forest, and something small and metal ticking against a telephone. “Statement. I was given jewelry.” “Withdrawn.” “I didn’t ask anything.” “I was withdrawing it in advance.” You asked: “Does it fit?” “It is sitting exactly where it was put.”',
    'At 1:41 you texted Hannah Reyes. A side door on Morse Reservoir: “I’m in a mood about somebody’s jewelry. And I wanted to come over. Both.” “Okay. At least you said it. Come in.” Afterward, in the basement: “Say it next time too. I’m not scared of bad. I’m scared of *fine.*”',
    'Saturday, noon, the family Dell. Somebody’s little sister had posted a photograph of a throat: a gold chain as fine as a thread, and two Greek letters nailed across a house on Jordan Avenue. So that was the tick. Teddy: “Is she happy?” You closed the window and looked up the Jets. That night two hundred and twelve people liked it. You have not said so to the desk.',
    'Your mother walked a container out to a Camry herself: “I’m not sending anything. I’m *handing* something.” Nora, on the third stair, counted to four. On the Monon you told Hannah it was letters. “A bracelet’s a present. Letters is a *label.* Are you okay?” “No.” “Okay. Thank you. Run in it. Don’t run from it.” “Wednesday.” “Wednesday.”',
    'Monday. Isaiah Booker played two minutes and took one rebound, and his father stood up and pointed down an arena at him. In a back room on Jordan Avenue you read Tack his mail from Pikeville, all of it, out loud. “Good hands.”',
    'Midnight, the Lambda Nu steps, the house across the street dark. You said: “I’d rather be on this porch with the lights on.” “That is in January. The desk has a calendar.” A breath. “The desk has, in fact, looked at it.” Then: “Drive the limit, Kincaid. A witness on file says you do.” The witness writes in blue ballpoint, and is on your mother’s refrigerator.',
    'Before the break, in the Read lot, with one glove off: “The desk is aware it has no standing.” Then: “And I am jealous anyway.” And, lighter: “I find I don’t care for it.” You asked which. “None of those are mutually exclusive.” And two words on a staircase, two weeks old, that nobody has mentioned since.'
  ],
  // castIntro: nobody new gets a dossier at the top (beat sheet §0). The one new character, Lincoln's aunt, unlocks
  // in-scene in `aunt` (fx.cast `lincoln_aunt`; the entry below matches it, so the engine resolves her name either way).
  // Other in-scene fx.cast refreshes: connor (`driveway`), sully (`sully_call`), kyle (`brandts`, BRANDT'S road only).
  castIntro: [],
  cast: {
    // ---- new (in-scene unlock; repeated here so the id resolves) ----
    lincoln_aunt: { name: 'Lincoln’s aunt', role: 'Wentworth Avenue, Chicago',
                    bio: 'Lincoln’s aunt. Wentworth Avenue. She has decided you are too thin and said so in a language you don’t have.' },

    // ---- existing characters: updated with what the player learned in S2E06 (the canon save). Nothing from S2E07. ----
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a camel coat, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend; Reid calls her “Care.” Writes briefs for the Indiana Daily Student, no byline, and runs a Corrections Desk of one. Stayed on a landing until 4:40: “I have you.” “Not yet.” Told you in a parking lot, with one glove off, that the desk has no standing and is jealous anyway. Over the break the desk verifies by telephone, at eleven, Central, from the fourth step of her back stairs. On Christmas night it was seventy minutes late and filed a statement it withdrew in the same breath: “I was given jewelry.” Asked whether it fit: “It is sitting exactly where it was put. That was a good question. It was the only one inside the rule.” On a dark porch on Jordan Avenue: “That is in January. The desk has a calendar. The desk has, in fact, looked at it.” In public: “Kincaid.”' },
    hannah:    { name: 'Hannah Reyes', role: 'Freshman · Forest Quad · home in Carmel',
                 bio: 'From Carmel. Wes’s girlfriend from sophomore fall until a dock in July. Nursing; runs the Monon with a Garmin lit green on her wrist; takes a pulse without asking. Her terms, said first: “I’m not going to let it go anywhere, Wes.” Answered a text at 1:41 on Christmas night with a side door on Morse Reservoir: “Shoes off.” “At least you said it. Come in.” “Say it next time too. I’m not scared of bad. I’m scared of *fine.*” Her statement for the review on January 11 is four sentences long: “I called. She’s alive. I’d had half a beer. I’d do it again.” EMT the next morning, on airway. On the Monon, told it was letters: “Run in it. Don’t run from it.” Your mother handed her a container. It comes back full; that is the rule at her house. Wednesday.' },
    nora:      { name: 'Nora Kincaid', role: 'Sister · 16 · Carmel',
                 bio: 'Deadpan, scorched, and never without a camera; shoots Tri-X in the darkroom their father plumbed. Wrote *JAN 3 — ASK* on the board in purple. Got a brick of Tri-X for Christmas from her father: “Who told you?” “I asked.” At the vigil, when her brother stepped between her and a pew two ahead: “I can see over you.” “Move anyway.” Was sent a Christmas message by Dani Castellano, with instructions to tell her brother nothing, and told him exactly that. Counts on her fingers on the third stair and keeps two theories. “I’ll find out. I usually do.”' },
    ellen:     { name: 'Ellen Kincaid', role: 'Mother · Carmel',
                 bio: 'Runs move-in day off a clipboard and teaches *Hamlet.* Writes the house on the hall whiteboard in green, “the law.” Hung a ninth stocking on the mantel this year, her husband’s gray boot sock, no name, and set a folding chair at the table. Her orange: “I didn’t open an envelope.” Keeps Ruth Ann Yoder’s letter on the refrigerator. Walked a container of ham out to Hannah Reyes’s Camry herself: “I’m not sending anything. I’m *handing* something.”' },
    jim:       { name: 'Jim Kincaid', role: 'Father · Carmel',
                 bio: 'An orthopedic surgeon who brought his own hex key and laminates his jumper-cable instructions. Took the question mark off his brother’s name on the board with his thumb, and called it his orange. On Christmas Eve in the garage, with a second opinion in the room, told his son 1979: Sample Street, a watch already off, three blows he knew the names of. “It worked. That’s the worst thing I know about it.” Asked whether anyone held his: “…No. I’d like to hear about whoever’s holding yours.” Outlined a birdhouse on the pegboard. Was told why the history seminar: “That’s a better reason than I had for orthopedics. Don’t tell your mother.”' },
    denny:     { name: 'Denny Kincaid', role: 'Uncle · a marina on Lake Monroe',
                 bio: 'Jim’s younger brother. Fixes outboards twenty minutes south of campus; has never worn a watch. Came to Christmas Eve at four, for the first time since Reagan, with a birdhouse his father gave him in 1986: “Then you got fifteen.” His orange: “I showed up.” Was in the doorway in 1979, and did three and a half years, later, for a bar in Mishawaka. “You didn’t load it. He did.” Was told the words for a watch, and said them back to you at the truck: “Watch check.” “Tell him I’m still thinking about it.” Shook his brother’s hand in the side yard. Easter.' },
    connor:    { name: 'Connor Kincaid', role: 'Brother · Purdue',
                 bio: 'The second of the five Kincaids. Six-four, at Purdue, drives an F-150, and apologizes to storm doors. Asks “You good?” twice. His orange: “I didn’t drop a class.” Thermo. Twice. Explained a lavalier to an eleven-year-old from under a textbook: “It’s the thing before you pin her.” “Is she happy?” “She’s probably smiling, bud. You just can’t see it.” Sat on the floor beside his brother when the Colts quit.' },
    teddy:     { name: 'Teddy Kincaid', role: 'Brother · 11 · Carmel',
                 bio: 'Youngest Kincaid. Knows every IU roster back to 1976 and writes the important things on his forearm. Keeps the law on oranges: one in every toe, one sentence, then Mass. Made the B team. Stood a birdhouse on an empty chair “so it can see.” Watched the Colts go fourteen and one: “They didn’t *lose.* They *quit.*” Was told, through a door frame, that somebody from school said he had a future in audit. “What’s audit?” “It’s where you check if people did what they said.” “…I’d be good at that.” Sat in the front seat to Bloomington by written contract, and wrote the box score under clause six.' },
    lincoln:   { name: 'Lincoln Zhou', role: 'Freshman · Briscoe 4 · in Carmel for the break',
                 bio: 'From Wenzhou. Arrived with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS. Spending the break in Carmel because Ellen Kincaid said so. Passed on his orange (“I am still reviewing my year”) and then reviewed it: “I asked for help with a camera.” Was given a cent on a card, a Lincoln for a Lincoln: “This is the wrong Lincoln.” Keeps it behind a button. Wept at a tree in a cinema, bolt upright. On the hall board: *LINC — AUNT (CHICAGO) JAN 2.* “Your sister watches you like you are weather. It is not fear. It is planning.”' },
    cole:      { name: 'Cole Mahler', role: 'Freshman · McNutt · Carmel · Zeta Chi pledge',
                 bio: 'Lacrosse shoulders and a Carmel Greyhounds lanyard. Gave Wes October 9 in order and said *call,* twice. On Zeta’s main stairs, with a hand on his neck, he was told to bow. At the Christmas vigil, two pews ahead of the Kincaids, at the sign of peace, he held his hand out over a stranger’s shoulder until it was taken. “Kincaid.” “Mahler.” Texted at 11:02 that night: *merry christmas. for me.* It has not been answered.' },
    tack:      { name: 'Lyle Tackett', role: 'Phi Lambda Nu · Senior',
                 bio: 'Twenty-four, Army, with eastern Kentucky in his voice. Has a daughter, Kaylee, four, in Clarksville. Calls Wes “Catcher.” Spending Christmas alone in a house built for sixty, in a back room off the furnace: a cot with hospital corners, a hot plate, a green-shaded lamp, a Ranger on blocks. Wears a Kentucky cap indoors (“Where I’m from it’s this hat or you ain’t got a head”) and took it off for an eleven-year-old, as a win in any court. Asked to be read a card from Pikeville because he “can’t do her handwriting,” and was. Keeps the photograph in his shirt pocket. “Watch check.” “On.” Of a man who did time for the same thing: “Bring him by. I’ll hold his. I got two wrists.” “Good hands.”' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate, from Indianapolis; a walk-on, number 00. Went down on a tilt table at minute fourteen: vasovagal. Two eggs, every day; he has witnesses. Against Bryant, with two minutes left, he checked in and took one rebound and handed it to a guard like a set of keys. His father stood up and pointed. “Felt like mine. The two minutes. Not anybody’s I was owing.” Is in the box score.' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi · home in Winnetka',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Sells Christmas trees in a Winnetka parish lot in a Zeta quarter-zip. Accepts every friend request, with a thumbs-up. Texted his boys and their families a Merry Christmas, and you a line of your own: “merry xmas kincaid. hope home’s good.” Is tagged in a photograph of a throat with his house’s letters on it.' },
    maeve:     { name: 'Maeve Halloran', role: 'Reid’s sister · 16 · Winnetka',
                 bio: 'The youngest Halloran. Texts in capitals, mostly about dresses. Wore green velvet on the twenty-fifth. Posts to Mobile Uploads from four inches away: *CARE GOT LAVALIERED!!!!!! ♥ ZX ♥ finally.*' },
    immy:      { name: 'Immy Daugherty', role: 'Sophomore · Lowell’s seminar',
                 bio: 'Imogen. Twenty, from Madison, down on the river. A thermos, a cardigan gone at one elbow, hair she cuts herself. Lent Wes her Morrow Caulaincourt, 1935, with a Madison bus transfer for a bookmark: “That’s how lending works, Kelley. January.” Texts in lower case from Madison. On Christmas: *on this day in 1812 your man had been home in paris a week pretending he hadn’t mislaid an army. what’s your excuse.* Was told p. 240. *everyone blames the weather. the weather was on time. read faster.* In his phone as IMMY (FOOTNOTES).' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk · home in Merrillville',
                 bio: 'From Merrillville, up in the Region: a bi-level off exit 253, a nonna who says “He eats,” seven kinds of fish on Christmas Eve. Works doubles at the front desk with the brass key to a guest binder that locks. Ended it on the loading dock on a Monday at four, kindly. No texts, no calls, until January: “You’ll know, ’cause I’ll tell you.” Sent Nora a Christmas message instead of you, and told her to tell you nothing. Nora did. There are three words in a box on your phone that you have not sent.' },

    // ---- phone thread / from ids used in S2E07 that are not cast ids (or not castIntro'd) ----
    'CORRECTIONS DESK':        { name: 'CORRECTIONS DESK' },
    'IMMY (FOOTNOTES)':        { name: 'IMMY (FOOTNOTES)' },
    'COLE MAHLER':             { name: 'COLE MAHLER' },
    'OWEN RENNER':             { name: 'OWEN RENNER' },
    'SULLY':                   { name: 'SULLY' },
    'CONNOR':                  { name: 'CONNOR' },
    'Ruth Ann Yoder':          { name: 'Ruth Ann Yoder' },
    'Colin Ambrose':           { name: 'Colin Ambrose' },
    '(847) 555-0142':          { name: '(847) 555-0142' },
    kyle_brandt:               { name: 'Kyle Brandt' },

    // ---- carried from S2E06 and earlier, repeated so old threads keep their names when earlier episodes are not loaded ----
    'Dani (5)':                { name: 'Dani (5)' },
    'Jordan Ave Confidential': { name: 'Jordan Ave Confidential' },
    mom:                { name: 'Mom' },
    'Tack':             { name: 'Tack' },
    'Teo':              { name: 'Teo' },
    'Kristen (RA)':     { name: 'Kristen (RA)' },
    'Brent Mahoney':    { name: 'Brent Mahoney' },
    'Rhett Strand':     { name: 'Rhett Strand' },
    'Gina Castellano':  { name: 'Gina Castellano' },
    dad:                { name: 'Dad' },
    'Isaiah':           { name: 'Isaiah' },
    'G':                { name: 'G' },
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
    'Briscoe 4':        { name: 'Briscoe 4' },
    'Zeta Chi':         { name: 'Zeta Chi' },
    'Jason Park':       { name: 'Jason Park' },
    'Megan Dwyer':      { name: 'Megan Dwyer' },
    'Pat Gallagher':    { name: 'Pat Gallagher' },
    '(219) 555-0148':   { name: '(219) 555-0148' },
    nyt:                { name: 'NYTimes.com' },
    reid_dad:           { name: 'Dad' }
  },
  start: 'cold_open',
  order: ['cold_open','received','cut_filing','letter','errand','driveway','desk_late',
          'wed_phone','basement_30','after_illinois','after_dontknow','after_here',
          'radio','sully_call','nye_fork','brandts','deck','ball','home_nye',
          'its_january','hour','cut_ballroom','after_hour',
          'sauerkraut',
          'i65','aunt','lions','painting','tavern','bridge','exhibits','curb','madison','cut_train','south',
          'cut_study']
});
