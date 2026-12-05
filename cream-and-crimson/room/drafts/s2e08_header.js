HEADER({
  id: 's2e08', season: 2, number: 8,
  // Public title "First Snow": the S2E07 end card promises it (*Next: “First Snow.”*, cut_study), the beat sheet §0 uses it,
  // and bible S2.137 / S2.154 confirm it. NOTE: season2_shape_PUBLIC.md row 8 still reads "January (finale, long)"; that
  // row is a working title in the public shape and was not updated when the end card shipped (reported to the room).
  // The sealed working title (bible §2, row E8) is one word; it appears nowhere here. number: 8 (engine: "S2 · E8").
  title: 'First Snow', subtitle: 'Closed. Not dead.',
  seasonFinale: true,   // Season 2 finale: the engine's end screen reads "End of Season 2" and points to the S3 room (as s1e10).
  airDate: '2010-01-03',
  // phones: s2e07's map, plus purvis (blackberry; heard only, through the Lambda Nu cordless; no phone block). Every
  // phone block in E8 is owned by wes: CORRECTIONS DESK (Wed 11:59 PM notice and e8c5_last; Thu rule-3 filing; Fri
  // e8c10_last), IMMY (FOOTNOTES) (e8m2_immy), hannah (her existing thread: Thu snow day; Fri night), nora (Fri),
  // (847) 555-0142 (Reid, e8m5_reid), SULLY (sms, the morning numbers), OWEN RENNER (Fri; from 'owen', as S2E07). The 11:59 ring is a
  // missed call (app 'call', missed:true, as S2E03's). The desk's calls (Mon 12:00 AM, Wed 4:38 PM) are prose, as in S2E07. The floor thread 'Briscoe 4' is not used in E8.
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr', marcus: 'razr', connor: 'razr', ellen: 'razr',
                   brick: 'razr', immy: 'razr', gwen: 'razr', levi: 'razr', denny: 'razr', owen: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry', audra: 'blackberry', jim: 'blackberry', maggie: 'blackberry',
                   bitsy: 'blackberry', purvis: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs', kyle: 'iphone3gs', kitty: 'iphone3gs', maeve: 'iphone3gs' } },
  // Recap: canon save only (STANDING RULE; plain strings). Nine lines: seven of S2E07 (on-path branches e7c1_asks#0,
  // e7c3_justnow#0, e7c4_sully#2, e7c5_nye#0 + e7m4_deck#1, e7c6_twelve#0, e7m5_owen#0, e7c7_central#1, e7c8_envelope#0,
  // e7c9_throat#0, e7x_card#1, e7c10_curb#0, e7c11_clasp#0, e7c2_ink#0), one of S2E05 (the letter; the fifteenth), one of
  // S2E03 (the dock, verbatim) with the S2E05 board and the season's two words. Quotes checked against the assembled
  // s2e03/s2e05/s2e07.js. Wes's knowledge only: no cutaways, no June, no drawer, no postcard, no binder line. "Not yet" is
  // named only as "two words".
  previously: [
    'Tuesday, before six, you put it in writing to a desk that had no standing: “The source is nevertheless jealous too.” At six minutes past midnight a correction came back: “The condition is now reported in two states. We do not regret the error.”',
    'A basement on Morse Reservoir with the lights on. Hannah stopped and asked where you had gone just now. You said: “…Illinois.” “Okay. Thank you.” And at midnight on New Year’s Eve, in a basement the size of a gym, you kissed her.',
    'New Year’s Eve, a garage, and Sully Sullivan three days dry. You told him: “Call me tomorrow.” On Kyle Brandt’s deck Cole Mahler said: “I’m where he got ‘juvenile.’ One word, in October.” You asked him why tell you. “Because you took my hand in a church in front of my mother.”',
    'At 12:01, two words from Batesville: *it’s january.* You wrote back: “It is. I’m asking on the 8th. In person.” Then an hour on the telephone with somebody on a back stair in next year. She counted down from four and stopped at two. You said: “Happy New Year, Caroline.” She said your name.',
    'On the third stair you told your sister the truth with no name in it. She came back with a manila envelope, two letters on it in grease pencil. “Tell her I said it’s a tax.”',
    'Saturday in Chicago: two bronze lions; a tavern under Michigan Avenue; “Nobody in this city keeps a column.” She took her scarf off. You said: “Received.” In your car she gave you a card, laminated: IF THE DESK IS CLOSED. Five rules, the last underlined twice. You gave her a headlamp bulb. Neither of you said a word about either.',
    'A curb on West 18th Street. Ninety seconds. She did not get out, and you did not ask. Then, at dusk, outside a train station, she put the chain back on in front of you. “Turn around.” “Not you. Kincaid. Not that one.” You held her hair out of the way instead.',
    'In blue ink, from LaGrange County: “I will tell you the number in January, if you want it.” You answered by hand. And in a green-stickered envelope since December, a letter from Columbus, Ohio: your membership held in abeyance, and until Friday, January 15, to answer Question 9, “personally or through counsel.”',
    'Three weeks ago, on a loading dock: “Then January. When we’re back. You’ll know, ’cause I’ll tell you.” You have kept every word of it. On the hall board, in purple: JAN 3 — ASK. And two words on a staircase, three weeks old, that nobody has mentioned since.'
  ],
  // castIntro: nobody new gets a dossier at the top (beat sheet §0). Dale Purvis (a voice on a speakerphone since S2E02)
  // is refreshed in-scene in `jordan_dusk` (fx.cast `purvis`; the entry below matches it). Owen refreshes in-scene in `landing`. Mrs. Carrow
  // gets no dossier; the yellow-scarf girl is not a cast entry.
  castIntro: [],
  cast: {
    // ---- in-scene refresh (S2E02's speakerphone voice; repeated here so the id resolves) ----
    purvis:    { name: 'Dale Purvis', role: 'Director of Risk Management · Phi Lambda Nu National, Columbus',
                 bio: 'You have never seen him. He says “Mr. Kincaid” the way other people say “the patient.”' },

    // ---- existing characters: updated with what the player learned in S2E07 (the canon save). Nothing from S2E08. ----
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a camel coat, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend; Reid calls her “Care.” Writes briefs for the Indiana Daily Student, no byline, and runs a Corrections Desk of one. Stayed on a landing until 4:40: “I have you.” “Not yet.” Over the break the desk verifies by telephone, at eleven, Central. Answered a jealousy filed in writing with a correction at eight past midnight: “The condition is now reported in two states.” Spent New Year’s on the fourth step of a back stair in her stockings, an hour behind you, and counted down from four. Took you to two lions and a tavern under Michigan Avenue, where she took her scarf off. Gave you a laminated card in capitals: IF THE DESK IS CLOSED. Five rules. *IT CANNOT BE CORRECTED.* Put a chain back on outside a train station, and would not be helped with the clasp. In public: “Kincaid.”' },
    hannah:    { name: 'Hannah Reyes', role: 'Freshman · Forest Quad · home in Carmel',
                 bio: 'From Carmel. Wes’s girlfriend from sophomore fall until a dock in July. Nursing; runs the Monon with a Garmin lit green on her wrist; takes a pulse without asking. Her terms, said first: “I’m not going to let it go anywhere, Wes.” “I’m not scared of bad. I’m scared of *fine.*” In a basement on Morse Reservoir, with the lights on, she stopped and asked where you had gone. “…Illinois.” “Okay. Thank you.” “I’m the place you can say Illinois out loud.” Kissed you at midnight on New Year’s Eve in Kyle Brandt’s basement. Brought the cooler. Her statement for the review on January 11 is four sentences long.' },
    nora:      { name: 'Nora Kincaid', role: 'Sister · 16 · Carmel',
                 bio: 'Deadpan, scorched, and never without a camera; shoots Tri-X in the darkroom their father plumbed. Wrote *JAN 3 — ASK* on the board in purple. Counts on her fingers on the third stair and keeps two theories. Was told the truth on that stair, with no name in it, and went to the darkroom for twenty minutes. Came back with a manila envelope, sealed and taped, two letters on it in grease pencil an inch high. “Don’t look. Tell her I said it’s a tax.” “I’ll find out. I usually do.”' },
    ellen:     { name: 'Ellen Kincaid', role: 'Mother · Carmel',
                 bio: 'Runs move-in day off a clipboard and teaches *Hamlet.* Writes the house on the hall whiteboard in green, “the law.” Hung a ninth stocking this year, her husband’s gray boot sock. Keeps Ruth Ann Yoder’s letter on the refrigerator. Walked a container of ham out to Hannah Reyes’s Camry herself: “I’m not sending anything. I’m *handing* something.” Took Lincoln in for the break because she said so.' },
    jim:       { name: 'Jim Kincaid', role: 'Father · Carmel',
                 bio: 'An orthopedic surgeon who brought his own hex key and laminates his jumper-cable instructions. On Christmas Eve in the garage told his son 1979: Sample Street, three blows, a chart that said *fall.* “It worked. That’s the worst thing I know about it.” Asked whether anyone held his: “…No. I’d like to hear about whoever’s holding yours.” Was told why the history seminar: “That’s a better reason than I had for orthopedics. Don’t tell your mother.”' },
    denny:     { name: 'Denny Kincaid', role: 'Uncle · a marina on Lake Monroe',
                 bio: 'Jim’s younger brother. Fixes outboards twenty minutes south of campus; has never worn a watch. Came to Christmas Eve for the first time since Reagan, with a birdhouse his father gave him in 1986. Was in the doorway in 1979. “Watch check.” “Tell him I’m still thinking about it.” Shook his brother’s hand in the side yard. On the board: *DEN — EASTER?*' },
    connor:    { name: 'Connor Kincaid', role: 'Brother · Purdue',
                 bio: 'The second of the five Kincaids. Six-four, a Purdue senior in mechanical engineering. Apologizes to storm doors, mailboxes and dropped buckets. Spends Christmas week under his own truck. Asks “You good?” twice, because the first one never counts. Knows one thing about a staircase in November, and the name of the boy whose girlfriend stopped it.' },
    teddy:     { name: 'Teddy Kincaid', role: 'Brother · 11 · Carmel',
                 bio: 'Youngest Kincaid. Knows every IU roster back to 1976 and writes the important things on his forearm. Made the B team. Watched the Colts go fourteen and one: “They didn’t *lose.* They *quit.*” Was told he had a future in audit: “…I’d be good at that.” Rode the front seat to Bloomington by written contract.' },
    lincoln:   { name: 'Lincoln Zhou', role: 'Freshman · Briscoe 4 · in Carmel for the break',
                 bio: 'From Wenzhou. Arrived with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS. Spent the break in Carmel because Ellen Kincaid said so. Keeps a cent on a card behind a button: “This is the wrong Lincoln.” Was driven to his aunt on Wentworth Avenue on January 2. Underlines things, as if he might take them to other departments.' },
    lincoln_aunt: { name: 'Lincoln’s aunt', role: 'Wentworth Avenue, Chicago',
                 bio: 'Lincoln’s aunt. Wentworth Avenue. She has decided you are too thin and said so in a language you don’t have. You bowed back.' },
    cole:      { name: 'Cole Mahler', role: 'Freshman · McNutt · Carmel · Zeta Chi pledge',
                 bio: 'Lacrosse shoulders and a Carmel Greyhounds lanyard. Gave Wes October 9 in order and said *call,* twice. At the Christmas vigil held his hand out over a stranger’s shoulder until it was taken. On Kyle Brandt’s deck on New Year’s Eve: “I’m where he got ‘juvenile.’ One word, in October, drunk. That’s all he ever had off me.” Told you about a boy called Hutch with a clipboard and your Tuesdays on it. Asked why: “Because you took my hand in a church in front of my mother. Don’t make it a thing.”' },
    owen:      { name: 'Owen Renner', role: 'Freshman · Briscoe 3 · Batesville · Zeta Chi pledge',
                 bio: 'Freckled, with a laugh that gets there before he does. His father was a Zeta and died when Owen was fourteen. Remembers up to nine, and then the blue, and then a sprinkler. Sits a half hour early for everything with his backpack on his knees. Spent December keeping track of when it wasn’t January. At 12:01: *it’s january.* You told him you would ask on the 8th, in person.' },
    sully:     { name: 'Brendan “Sully” Sullivan', role: 'Lambda Nu pledge · Briscoe 4',
                 bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, Sox hat, four sisters, and a race call for everything, including stairs. Lord of Misrule at Saturnalia. Lent you a plastic horse with one leg up “till January” and wants it back. On New Year’s Eve, in a garage, three days dry, he told one person. You told him: “Call me tomorrow.”' },
    tack:      { name: 'Lyle Tackett', role: 'Phi Lambda Nu · Senior',
                 bio: 'Twenty-four, Army, with eastern Kentucky in his voice. Has a daughter, Kaylee, four, in Clarksville. Calls Wes “Catcher.” Spent Christmas alone in a back room off the furnace of a house built for sixty. Was read a card from Pikeville, all of it, out loud, and keeps the photograph in his shirt pocket. “Watch check.” “On.” “Good hands.”' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate, from Indianapolis; a walk-on, number 00. Went down on a tilt table at minute fourteen: vasovagal. Against Bryant, with two minutes left, he checked in and took one rebound. His father stood up and pointed. Is in the box score.' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi · home in Winnetka',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Accepts every friend request, with a thumbs-up. Texted you Merry Christmas, and a happy new year after midnight. You sent one back: “happy new year, man.”' },
    maeve:     { name: 'Maeve Halloran', role: 'Reid’s sister · 16 · Winnetka',
                 bio: 'The youngest Halloran. Texts in capitals, mostly about dresses. Posts to Mobile Uploads from four inches away: *CARE GOT LAVALIERED!!!!!! ♥ ZX ♥ finally.*' },
    immy:      { name: 'Immy Daugherty', role: 'Sophomore · Lowell’s seminar',
                 bio: 'Imogen. Twenty, from Madison, down on the river. A thermos, a cardigan gone at one elbow, hair she cuts herself. Lent Wes her Caulaincourt with a Madison bus transfer for a bookmark: “That’s how lending works, Kelley. January.” Texts in lower case. Was told, at p. 311, that he should have sent the Guard. In his phone as IMMY (FOOTNOTES).' },
    ruthann:   { name: 'Ruth Ann Yoder', role: 'Freshman · Read Center · Caroline’s roommate',
                 bio: 'From LaGrange County. Nursing. Cannot tell a lie and can tell when she hears one. Her letter to your mother, in blue ballpoint, is on the Kincaid refrigerator under an Indiana magnet. Wrote two pages to the Kincaid house over the break, in blue ink: “The amount is smaller. I counted over the break. I will tell you the number in January, if you want it.” You answered by hand, the same night.' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk · home in Merrillville',
                 bio: 'From Merrillville, up in the Region: a bi-level off exit 253, a nonna who says “He eats,” seven kinds of fish on Christmas Eve. Works doubles at the front desk with the brass key to a guest binder that locks. Ended it on the loading dock on a Monday at four, kindly. No texts, no calls, until January: “You’ll know, ’cause I’ll tell you.” Sent Nora a Christmas message instead of you. There are three words in a box on your phone that you have not sent.' },

    // ---- phone thread / from ids used in S2E08 that are not cast ids (or not castIntro'd) ----
    'CORRECTIONS DESK':        { name: 'CORRECTIONS DESK' },
    'IMMY (FOOTNOTES)':        { name: 'IMMY (FOOTNOTES)' },
    'OWEN RENNER':             { name: 'OWEN RENNER' },
    'SULLY':                   { name: 'SULLY' },
    '(847) 555-0142':          { name: '(847) 555-0142' },

    // ---- carried from S2E07 and earlier, repeated so old threads keep their names when earlier episodes are not loaded ----
    'COLE MAHLER':             { name: 'COLE MAHLER' },
    'CONNOR':                  { name: 'CONNOR' },
    'Ruth Ann Yoder':          { name: 'Ruth Ann Yoder' },
    'Colin Ambrose':           { name: 'Colin Ambrose' },
    kyle_brandt:               { name: 'Kyle Brandt' },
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
  order: ['cold_open','darkroom','buffalo','kitchen_table','reply_own','reply_counsel','reply_withdraw',
          'garage','call_sun',
          'monon_four',
          'post_offices','cut_door',
          'cut_saab','last_call','notice',
          'snow_day','cut_invite','title_game',
          'road_south','briscoe_back','cut_shoebox','landing','forest','carmel_rule',
          'jordan_dusk','stepladder','tenth','desk_minute','cut_drawer','four_n','porch_snow','cut_carrow']
});
