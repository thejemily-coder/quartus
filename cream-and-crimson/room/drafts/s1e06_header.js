HEADER({
  id: 's1e06', season: 1, number: 6,
  title: 'Hysteria', subtitle: 'Cleaner than the rest.',
  airDate: '2009-10-10',
  // phones: same map as E5 (Reid on the blackberry skin, matching E5's map and the BlackBerry the E5 pit cutaway gives him).
  // Added per the E6 era notes: nora (LG enV2, side-flip QWERTY; renders on razr), julie and reggie (flips).
  // Only wes owns phone blocks in E6.
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs' } },
  // Recap: written for the canon save only (STANDING RULE, DECISIONS): plain lines, no conditionals on E1-E5 choices.
  // E1-E4 in two lines, E5 in seven. Player knowledge only: nothing sealed, no cutaway undertext (no 2:51, no 4:12,
  // no Saab, no "Take him home", nobody named as the one who folded the sweatshirt).
  previously: [
    'Move-in day: a futon up five flights for Dani Castellano, who calls you “Carmel.” She is your girlfriend now, out loud. The Zeta Chi fire stairs: Caroline Whitlock, Reid Halloran’s girlfriend, a game with rules she wrote, and a blog with no byline. She is in your phone as CORRECTIONS DESK. She says good night in the third person.',
    'The night Lambda Nu voted, a porch rail on North Jordan: you told Caroline what a surveyor’s clipboard said about your lot, on the record. On Wednesday her blog ran it and left one name out. In the kitchen Colin counted “one person present who could read,” and looked at Drew. You dried a pot.',
    'Tuesday, six a.m., the Lambda Nu lawn. Sully’s knee went on push-up nine, and you went so slow the count had to wait for him. “You carrying him, Kincaid?” “I’m slow, sir.” Afterward, not joking: “Don’t do that again. Do it Thursday.”',
    'The laundry room. Owen Renner, from Batesville, folding a stranger’s pajamas so nobody could be mad he took the dryer. His dad’s Zeta number was fourteen; now it was his. Thursday was “Library hours.” “There is not one book.” You tore the top off a dryer-sheet box and wrote *KINCAID, 4 North. If anything.*',
    'Tuesday nights, Wells, fourth floor: a study group that had been a lie to Lake Forest until she made it true. One statement each, per sitting. A statement can’t be answered, only received. Yours: your father looks at your hand at every dinner and has never said a word about it. “Received.”',
    'Thursday night, the fifth floor. Dani knows there is a door with the name Mahler on it. “I’m not knocking. I’m just saying I know where it is now.” At 1:24 she asked you for something for the first time. “Stay.” You stayed. That morning you had told Isaiah you would be on the stairs at five-twelve.',
    'Friday, 5:20 by your watch. Owen on the third-floor landing, already on his side, a navy sweatshirt that wasn’t his folded under his head, XIV on his palm. You held his head and said his name until the medics came. Then you sat on the bottom stair beside Isaiah and counted it with him, out loud. “Monday.” “Tuesday at ten.”',
    'Your first call was to CORRECTIONS DESK. “Up to, or in?” “Up to.” Tanner opened his door four inches: “I didn’t see anything, man.” You hadn’t asked. You told IUPD what you saw: the numeral, the side he was lying on, the blood already dry. By noon the story was that he had left sober and gone home alone.',
    'The Briscoe lot. She suspended off the record. “On.” “Then it’s mine. I’ll do with it what a paper does. Don’t ask.” “Statement. I was awake at five-twenty this morning.” You parted without the knock. At 12:44, an unsaved number: “heard you were the one who found him. thanks man. — Reid.” Hoosier Hysteria is Friday. Teddy made a sign.'
  ],
  // New this episode. Dossiers unlock at the cold open: first-meeting surface only. Purcell was met in E5 but never had
  // a dossier; she has a scene of her own here. Sean is surface only (a name, a class year, a volume).
  castIntro: ['julie', 'reggie', 'yvette', 'purcell', 'sean'],
  cast: {
    // ---- new this episode ----
    julie:     { name: 'Julie Renner', role: 'Owen’s mother · Batesville',
                 bio: 'Takes the Friday calls at the casket company. Brought the blue blanket. Writes down who sent what.' },
    reggie:    { name: 'Reggie Booker', role: 'Isaiah’s father · Indianapolis',
                 bio: 'Twenty years on the number eight bus, with a congregation on it. A deacon. The man in the 1986 practice photo over his son’s desk. Put in for Monday off to be by the phone.' },
    yvette:    { name: 'Yvette Booker', role: 'Isaiah’s mother · Indianapolis',
                 bio: 'Can be heard from the back of the house, and from the back of most other buildings.' },
    purcell:   { name: 'Officer R. Purcell', role: 'IU Police Department',
                 bio: 'Took Wes’s statement in the RA office on Briscoe 3, beside the fish tank. Writes down what you saw and nothing you think. Clipped a dryer-sheet box top into her folder: “That goes with his things.”' },
    sean:      { name: 'Sean Halloran', role: 'Reid’s older brother · Indiana ’05',
                 bio: 'Zeta Chi, back for Homecoming. Loud.' },

    // ---- existing characters: updated with what the player learned in E5 (the canon save) ----
    owen:      { name: 'Owen Renner', role: 'Freshman · Briscoe 3 · Batesville · Zeta Chi pledge',
                 bio: 'Freckled, a third-floor kid with a laugh that gets there before he does. Folds other people’s laundry so they can’t be mad at him for taking the dryer. His mother, Julie, works at the casket company. His father was a Zeta and died when Owen was fourteen; Owen’s number is his, XIV. Found on the north-stair landing of Briscoe 3 on Friday, October 9. Bloomington Hospital.' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate, from Indianapolis. Hung his father’s 1986 IU practice photo before he unpacked a shirt; his father drives the number eight bus. Two-a-days at the SRSC, one tap of the ball per landing on the stairs. Counts generous: “That’s a Christian count.” The walk-on tryout is Monday, October 12. The echo, “a picture of a heart,” is Tuesday at ten. Dani calls him “Deacon.” Prays for people by name, out loud.' },
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a wax jacket, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend. Writes briefs for the Indiana Daily Student, no byline, and a blog with none either. Keeps a black notebook with an elastic band. What you saw goes in it; what you were told goes in the other column. Tuesdays she runs a study group at Wells. Says good night in the third person.' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk',
                 bio: 'From Merrillville, up in the Region. Works doubles at the front desk in Wes’s crimson KELLEY lanyard and audits the guest binder with a wooden ruler: after seven, everybody signs in, “I don’t care if it’s the Pope.” Second chair on mock trial. Her father, Ray, has nineteen years on the hot strip at Gary Works; his checks run out in December, and he drove to Warsaw in a tie. Sings Lady Antebellum into a hairbrush. Calls Wes “Carmel,” and “Wesley James” when she means it.' },
    sully:     { name: 'Brendan “Sully” Sullivan', role: 'Freshman · Briscoe 4 · Phi Lambda Nu pledge',
                 bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, a scar through one eyebrow, a knee brace worn like a decoration. Four sisters, so he can French-braid in ninety seconds. Counts who eats. Knows how a statement works: “What you saw, in order. Don’t tidy.” Named Wes “Carmel” within an hour.' },
    teo:       { name: 'Teo Villarreal', role: 'Freshman · Briscoe 4 · Phi Lambda Nu pledge',
                 bio: 'From East Chicago. Calm, quiet, and always standing somewhere with a sightline to the door. Dani’s euchre partner. Sends forty dollars home every Friday from the Western Union at the Kroger. Runs the Lambda Nu kitchen now, off a rota with every name spelled right. “Hands in your pockets, then.”' },
    lincoln:   { name: 'Lincoln Zhou', role: 'Freshman · Briscoe 4',
                 bio: 'Arrived with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS. Scores every room’s laughs (“strong audience”; “no laugh”). Chose his own name. Applied to a club; the club voted. Carries a Nikon and, on the morning it mattered, did not take a picture. He wants this known.' },
    tack:      { name: 'Lyle Tackett', role: 'Phi Lambda Nu · Senior',
                 bio: 'Twenty-four, Army, with eastern Kentucky in his voice and a University of Kentucky cap on his head. Runs the boiler and the fuse box. Has a daughter, Kaylee, four, in Clarksville, Tennessee. Calls Wes “Catcher.” Leaves a thermos on the dock step and says what the job is: “That’s the whole job.”' },
    brick:     { name: 'Brick', role: 'Phi Lambda Nu · Pledge educator',
                 bio: 'Wide, friendly, with a whistle on a lanyard, a cap on backward and a left ear like a dried apricot. Calls “Watch check!” at lineup and expects “On, sir.” Said, the morning after, with no whistle: “Then somebody did one thing right.”' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Calls Wes “the honest man,” and wants him at Zeta Chi. Wrote Owen Renner’s bid card by hand. Texted Wes from an 847 number the day Owen was found: “thanks man.”' },
    juice:     { name: 'Jason “Juice” Park', role: 'Freshman · Briscoe 4 · Zeta Chi pledge',
                 bio: 'From Fishers. The best hair on the floor, glasses off for parties, and a habit of doing the math out loud. Asked Wes one question on Friday morning, before anyone had told him who: “Was he breathing?”' },
    tanner:    { name: 'Tanner Hollis', role: 'Freshman · Briscoe 4 · Zeta Chi pledge',
                 bio: 'From Evansville. Shakes hands like a candidate and carries a pocket Constitution. On Friday morning he opened his door four inches and said he didn’t see anything. Nobody had asked.' },
    ruthann:   { name: 'Ruth Ann Yoder', role: 'Freshman · Read Center · Caroline’s roommate',
                 bio: 'From LaGrange County, in jeans for the first time in her life. Nursing; works the flu clinic. Cannot tell a lie and can tell when she hears one. Knows how a watch like Wes’s is wound (“Twenty turns. Mornings.”), and smiled at him for the first time saying it.' },
    kasia:     { name: 'Kasia Kowalczyk', role: 'Freshman · Kokomo',
                 bio: 'Docs, a grown-out bleach stripe, a septum ring she flips up out of sight for company. Her T-Mobile Sidekick died with her grandmother’s voice in it, and she keeps it plugged in anyway. Going through Kappa Rho recruitment because she promised her Babcia. “I’m from Kokomo. We just say the thing.”' },
    hannah:    { name: 'Hannah Reyes', role: 'Freshman · Forest Quad',
                 bio: 'From Carmel. Wes’s girlfriend from sophomore fall until a dock in July. Nursing; runs at six; works the Health Center flu clinic with Ruth Ann Yoder. Taught him, at sixteen, with a Red Cross card, how to hold a head: “Stay with him. Don’t let go of the head. Make the call.”' },

    // ---- phone thread / from ids used in E6 that are not cast ids ----
    'CORRECTIONS DESK': { name: 'CORRECTIONS DESK' },
    '(847) 555-0142':   { name: '(847) 555-0142' },
    'Owen Renner':      { name: 'Owen Renner' },
    'Briscoe 4':        { name: 'Briscoe 4' },

    // ---- E1-E5 phone-only ids, repeated so old threads keep their names when earlier episodes are not loaded ----
    dad:              { name: 'Dad' },
    'Zeta Chi':       { name: 'Zeta Chi' },
    'Jason Park':     { name: 'Jason Park' },
    'Dani (5)':       { name: 'Dani (5)' },
    'Megan Dwyer':    { name: 'Megan Dwyer' },
    'Pat Gallagher':  { name: 'Pat Gallagher' },
    '(219) 555-0148': { name: '(219) 555-0148' },
    kyle_brandt:      { name: 'Kyle Brandt' },
    nyt:              { name: 'NYTimes.com' },
    reid_dad:         { name: 'Dad' },
    mom:              { name: 'Mom' }
  },
  start: 'cold_open',
  order: ['cold_open','laundry_print','cut_kasia','icu_alone','icu_isaiah','porch_sunday',
          'sunday_call','cut_ids','call_desk',
          'cut_audit','floor_monday','chapter_commons','echo_tue','wells_two','cut_naveen','cut_zeta','purcell_wed',
          'cold_lineup','balloon','julie_friday','hysteria_line','hysteria_stands','concourse','cut_nora',
          'porch_fathers','cut_tailgate','jordan_joke','jacket_walk','cut_tanner','sunday_correction','cut_list',
          'dani_monday','tag_tie']
});
