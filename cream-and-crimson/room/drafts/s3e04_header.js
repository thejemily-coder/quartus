HEADER({
  id: 's3e04', season: 3, number: 4,
  // Public title "In the Room": the S3E03 end card promises it (END OF EPISODE THREE. Next: “In the Room.”, checked in the
  // assembled game/episodes/s3e03.js), season3_shape_PUBLIC.md row 4 reads "In the Room", and s3e04_beats.md ruling 1 / §0
  // uses it. All three agree. Subtitle from the beat sheet §0. number: 4 (engine: "S3 · E4"; the beat sheet §0 has 4;
  // the workflow's "number:2" would sort this before S3E03 in the manifest and is not followed).
  // airDate = the cold open: Mon Jan 25, 2010, 6:55 AM (the last call is entered at 12:10 AM Mon Feb 1, as Sunday's).
  // S3 meter caps (season3_bible.md §5.1): romance 30; every other 0-N meter 20; wes.want -12..+12; wes.belief -5..+5.
  // E4 award stops (beat §0.1): kelsey.bond 12, kelsey.trust 11, kelsey.family 2, dani.anger 7, caroline.bond 18,
  // ruthann.bond 13, cole.thaw 9, tack.bond 16, wes.want 12. Every award in the parts carries its own clamp.
  title: 'In the Room', subtitle: 'Asked, and answered.',
  airDate: '2010-01-25',
  // phones: s3e03's map unchanged (lincoln stays iphone3gs as shipped; the beat sheet's 'razr' for him is not followed),
  // plus lindsay (razr). Every phone block in E4 is owned by wes: CORRECTIONS DESK (desk calls, app 'call': Mon, the
  // 12:50 AM Wednesday call, Sunday's), KELSEY (SCOREBOARD) (Wednesday, Sunday), SULLY (twenty-eight to thirty-four),
  // hannah (her existing thread: Monday's one number), Home (Teddy on the house line, app 'call', the thread S1E09 opened),
  // (317) 555-0139 (Lindsay's first text, Thursday night) and the Facebook feed (Sunday night).
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry', kelsey: 'razr', teddy: 'razr',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr', marcus: 'razr', connor: 'razr', ellen: 'razr',
                   brick: 'razr', immy: 'razr', gwen: 'razr', levi: 'razr', denny: 'razr', owen: 'razr', lindsay: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry', audra: 'blackberry', jim: 'blackberry', maggie: 'blackberry',
                   bitsy: 'blackberry', purvis: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs', kitty: 'iphone3gs', maeve: 'iphone3gs' } },
  // Recap: canon save only (STANDING RULE; plain strings). Nine lines, all S3E03, in the order Wes lived them, on-path
  // branches e3c1_server#0, e3m2_ballot#0, e3m3_jersey#1 ('8'), e3m8_serve#0 (overhand), e3c4_twice#2 (historian),
  // e3c5_rules#1 ("I like that you said it."), e3c6_dawn#0, e3c3_immy#2 ("You'd like her."), e3c7_backway#1,
  // e3c8_telldani#0, e3c9_herminute#0, e3c10_filing#0 (by telephone), e3c11_after#1, e3c13_file#0, e3c12_slydog#0,
  // e3c14_saturday#1 ("This is weird."), e3m12_nora#1 (franklin). Every quote checked against the assembled s3e03.js.
  // NOT used from the beat sheet's draft recap: "Teddy wrote KELSY? on his arm" (the forearm picture is on e3m12's
  // non-canon 'arm' road; on the canon 'franklin' road Wes only heard Teddy say "I'm writing it down"). Nora's texts keep
  // their straight apostrophes as shipped. Wes's knowledge only: no cutaway, nothing from E4, no sealed noun.
  previously: [
    'Kelsey brought the Wednesday: a co-rec team called NOTORIOUS D.I.G., and you in number eight. You served overhand. A ball found your forehead. “That’s okay, bud! The floor needed that one!”',
    'In her loft she asked the second time what you want to be. “A historian. Or I’m kidding myself.” “Those aren’t the only two.” Then her whole sheet, said plainly: “I’m waiting till I’m sure. You’ll know because I’ll tell you.” You said: “I like that you said it.”',
    'At 6:25 in her doorway you told her: “I’m not seeing anybody else.” “We’ll do the rest of that sentence Tuesday. I want to be awake for it.”',
    'You did not go to Collins. You telephoned. “Are you happy?” “You’d like her.” “You *think.* Bring the book back when you know.” It is due on the twenty-fifth.',
    'Thursday at 6:50 Dani was waiting on the loading dock. Come in the front, she said; she is the desk. You told her in three plain sentences. “I’m gonna need a minute, Carmel. Don’t say nothin’ else right now. I’ll come find you.” You said nothing, and walked round to the front.',
    'At 12:05 that night you filed it with the desk, by telephone, in her form. “Received.” You said the source wanted the desk to hear it from the source. The next night it asked a name. “Arnett, Kelsey. Franklin. Thanks doors. The desk has what it requires and will not ask for more.”',
    'Reid, outside the SRSC: “Care says you’ve got a new one. That’s, what, three since desk girl? *Accounting study group.* You sly dog.” You laughed, and let it lie.',
    'Hannah, in the Forest lobby, off her run. You started with “This is weird.” She closed her own rule out loud. “Then send me Mondays. Just Mondays. You’ve got somebody to count for now.”',
    'Sunday the Colts went to Miami. You said her name in the bunker with Teddy on the line: “Who’s Kelsey.” “Hang on. I’m writing it down.” An hour later, Nora: “who\'s kelsey. teddy says you said kelsey.” “she\'s from franklin. don\'t tell mom yet.” “i am a VAULT”'
  ],
  // castIntro: Lindsay (beat sheet §0). Her name has been known since S3E02 ("Linds"), so the opening dossier holds only
  // that; lindsay_kitchen extends it with an fx.cast once he has met her (scissors, hands, a house south of Third).
  // Kelsey's dossier gains "Finishes sentences on the day she said she would." by fx.cast in teter_exclusive (not here:
  // it would be a spoiler at the episode open). Bree, Pam, Mamaw, the gray team and the bank's old men get no dossier.
  // Existing bios below are updated with what the player learned in S3E03 on the canon save (Wes's knowledge; no
  // cutaway; nothing from E4). Ruth Ann is not repeated: her S3E03 fx.cast bio stands and must not be overwritten.
  castIntro: ['lindsay'],
  cast: {
    // ---- new this episode ----
    lindsay:   { name: 'Lindsay Arnett', role: 'Senior · A-D-Tau · Kelsey’s sister',
                 bio: 'Kelsey’s sister, “Linds.” A senior in Kelsey’s house.' },

    // ---- existing characters: what the player learned in S3E03 (the canon save). Nothing from S3E04. ----
    kelsey:    { name: 'Kelsey Arnett', role: 'Freshman · Teter · A-D-Tau pledge · home in Franklin',
                 bio: 'From Franklin, Indiana, south of Indy: a courthouse, a college and a Dairy Queen, in that order. Fifth of five, “the caboose”; carried round the house like a football till she was twelve. Her sister Linds is a senior in her house. Her father does furnaces, and when one is past saving he will not say it is dead: “She’s tired.” He stood on an ottoman for the Colts and cried when they went to Miami. Elementary ed: “I’m gonna be Miss Arnett, room nine, and I’m gonna be *so* good at it.” Outside hitter, all-conference. Captains a co-rec team called NOTORIOUS D.I.G. and put you in number eight; from the floor: “That’s okay, bud! The floor needed that one!” Thanks doors, and the ball. Beat you at flip cup eight-nothing (“a *close* eight-nothing”). Asked you twice what you want to be and will not ask a third time: “Third time you just tell me.” Told you her whole sheet, plainly: “I’m waiting till I’m sure. You’ll know because I’ll tell you.” In her doorway at dawn you said you weren’t seeing anybody else: “We’ll do the rest of that sentence Tuesday. I want to be awake for it.” Rooms with Bree Novak, who has a Post-it treaty and counts to thirty. “I’m fun. I’m not fast.”' },
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center · Kappa Rho pledge',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a camel coat, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend; Reid calls her “Care.” Writes briefs for the Indiana Daily Student, no byline, and runs a Corrections Desk of one, by telephone, from a Saab or a stair whose light goes out if one keeps still. Wears a gold lamb the size of a thumbnail, her mother’s pin. Recited a March of eleven hundred faces in a parked car while you held the watch: nothing over one and a half. “Do not be struck in the face, Kincaid.” You were. At Wells, Session 2, she had you initial her study card, W.K., in her pen: “The house reads initials, not names.” Received your Statement at five past twelve: the source has been seeing someone. The next night the desk amended itself and asked a name. She had stood behind that girl at nineteen doors on Jordan Avenue: “She thanked every one. It was the only sincere thing said on this street that week. I counted.” “Arnett, Kelsey. Franklin. Thanks doors. The desk has what it requires and will not ask for more.” In public: “Kincaid.”' },
    hannah:    { name: 'Hannah Reyes', role: 'Freshman · Forest Quad, B 714 · home in Carmel',
                 bio: 'From Carmel. Wes’s girlfriend from sophomore fall until a dock in July. Nursing; runs the Monon with a Garmin lit green on her wrist; takes a pulse without asking. “I’m not scared of bad. I’m scared of *fine.*” Wanted a number every morning, any number but six. You sent her 2: “2?? is that out of 2.” Saturday in the Forest lobby, gross and honest off her run, she read the ball seam on your forehead and heard it on the third try: you are seeing somebody. “Because I asked you to be honest once and you took it as a job. I like that about you.” “You can’t fake doors.” Then she closed her own rule: “Then send me Mondays. Just Mondays. You’ve got somebody to count for now.”' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk · home in Merrillville',
                 bio: 'From Merrillville, up in the Region. Ended it on the loading dock in December, kindly, and then told you. Back on the desk Tuesdays, four to eight: “Hi, Carmel.” Has mock trial in February, playing the bank guy. Sophia, seven, back in Merrillville, sent her a front tooth in a metal first-aid box with two quarters taped to the lid, to carry on the day of their father’s thing. Was waiting for you on the loading dock at ten to seven on that Thursday, because it was the only place she knew you’d come: “You come in the front. You say ‘mornin’, Dani.’ I say ‘mornin’, Carmel.’ That’s the whole job. I ain’t your girlfriend and I ain’t your mama and I ain’t a wall you got to sneak round. I’m the desk.” You told her in three plain sentences. “I’m gonna need a minute, Carmel. Don’t say nothin’ else right now. I’ll come find you.” You gave her the minute, and walked round to the front.' },
    immy:      { name: 'Immy Daugherty', role: 'Sophomore · Lowell’s seminar · Collins',
                 bio: 'Imogen. Twenty, from Madison, down on the river. A thermos, a green sweater that lost an argument with a cat, hair she cuts herself. Said “No” to your Smolensk across Lowell’s table for nine minutes and did it beautifully: “Forces don’t winter, Kincaid. Pick.” At Collins, under a slanted ceiling and a string of chili-pepper lights: “This is a book club with one book.” You did not go back. You telephoned, from the stairs. “Are you happy?” “You’d like her.” “You *think.* Bring the book back when you know.” Her Caulaincourt is due the twenty-fifth, with a Madison bus transfer at 412: “I will take it late. I will not take it unread.”' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi · home in Winnetka',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Has known her since they were five. “She’s going to run that house by junior year, and I’m going to be the guy holding the coat.” Texted after the exchange: “heard you got smoked by a freshman lol.” Outside the SRSC on a Friday: “Care says you’ve got a new one. That’s, what, three since desk girl? *Accounting study group.* You sly dog. I should’ve thought of that.” You laughed, and let it lie. His number is still not saved in your phone.' },
    sully:     { name: 'Brendan “Sully” Sullivan', role: 'Phi Lambda Nu · Briscoe 4',
                 bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, Sox hat, four sisters, and a race call for everything. Dry since the twenty-eighth of December. Texts you a number every morning at 5:15, lower case, with a period, and you send the same one back; the week the Colts went to Miami it ran twenty-two to twenty-seven. Came out of a candlelit house with a pin on his pocket. You put out a hand. He held it. “Nineteen.” He did not say it as a number. Plays co-rec for NOTORIOUS D.I.G., having never played. Says the ball on your forehead is a good bruise.' },
    teddy:     { name: 'Teddy Kincaid', role: 'Brother · 11 · Carmel',
                 bio: 'Youngest Kincaid. Knows every IU roster back to 1976 and writes the important things on his forearm. Holds the Sunday call by right and by treaty. Kept you on the line from a pantry for the third quarter against the Jets, because it was overtime last time and you were there, and that is how luck works: you stay on. Heard you say a name to the room. “Who’s Kelsey.” “Is he a Colts fan?” “Okay.” Then: “Hang on. I’m writing it down.” Thirty to seventeen. Miami.' },
    nora:      { name: 'Nora Kincaid', role: 'Sister · 16 · Carmel',
                 bio: 'Deadpan, scorched, and never without a camera; shoots Tri-X in the darkroom their father plumbed and counts her exposures with her lips. Wrote *ASKED. (NOT DONE.)* on the board in purple, and under it *SUMMER.* Is angrier than she was, “which I’m told is progress.” Took an hour and twenty minutes to hear a name from the kitchen: “who\'s kelsey. teddy says you said kelsey.” You told her: she’s from Franklin, don’t tell Mom yet. “i am a VAULT.” “mom\'s reading over my shoulder.” “kidding.” “mostly.”' },

    // ---- phone thread / from ids used in S3E04 that are not cast ids ----
    'CORRECTIONS DESK':        { name: 'CORRECTIONS DESK' },
    'KELSEY (SCOREBOARD)':     { name: 'KELSEY (SCOREBOARD)' },
    'SULLY':                   { name: 'SULLY' },
    'Home':                    { name: 'Home' },
    '(317) 555-0139':          { name: '(317) 555-0139' },
    // Facebook from-names in fb_official (Sunday night)
    'Kelsey Arnett':           { name: 'Kelsey Arnett' },
    'Caroline Whitlock':       { name: 'Caroline Whitlock' },
    'Reid Halloran':           { name: 'Reid Halloran' },
    'Nora Kincaid':            { name: 'Nora Kincaid' },
    'Mateo Villarreal':        { name: 'Mateo Villarreal' },
    'Brendan Sullivan':        { name: 'Brendan Sullivan' },
    'Bree Novak':              { name: 'Bree Novak' },
    'Lindsay Arnett':          { name: 'Lindsay Arnett' },
    'Maggie Kincaid':          { name: 'Maggie Kincaid' },
    'Connor Kincaid':          { name: 'Connor Kincaid' },

    // ---- carried from S3E03 and earlier, repeated so old threads keep their names when earlier episodes are not loaded ----
    'IMMY (FOOTNOTES)':        { name: 'IMMY (FOOTNOTES)' },
    '(847) 555-0142':          { name: '(847) 555-0142' },
    '90999':                   { name: '90999' },
    mom:                       { name: 'Mom' },
    'OWEN RENNER':             { name: 'OWEN RENNER' },
    'COLE MAHLER':             { name: 'COLE MAHLER' },
    'CONNOR':                  { name: 'CONNOR' },
    'Ruth Ann Yoder':          { name: 'Ruth Ann Yoder' },
    'Colin Ambrose':           { name: 'Colin Ambrose' },
    kyle_brandt:               { name: 'Kyle Brandt' },
    'Dani (5)':                { name: 'Dani (5)' },
    'Jordan Ave Confidential': { name: 'Jordan Ave Confidential' },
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
  order: ['cold_open','chapter_room','porch_both','seminar_due','monday_call','dani_tuesday3','teter_exclusive','wells_three',
          'desk_likes','cole_gym','cole_porch','lounge_union','wildermuth_second','ruth_walk','teter_lot','binder_thursday',
          'floor_exchange','signout_walk','lindsay_kitchen','bank_saturday','bank_sunday','sunday_home','fb_official',
          'cut_lobby','sunday_like','tag_scarf']
});
