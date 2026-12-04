HEADER({
  id: 's2e05', season: 2, number: 5,
  // Public title "Home": the S2E04 end card promised it (*Next: “Home.”*, cut_laundry), season2_shape_PUBLIC.md row 5
  // reads "Home" (Dec 20 - 23), and the beat sheet §0 uses it. All three agree. The sealed working title is not used.
  // number: 5 (the fifth episode of Season 2; the engine labels it "S2 · E5" from this field, and validate_ep.js orders
  // earlier episodes by season*1000+number, so 4 would collide with s2e04).
  title: 'Home', subtitle: 'The wrong song on.',
  airDate: '2009-12-20',
  // phones: s2e04's map, plus kyle (iphone3gs, beat sheet §0) and kitty (iphone3gs). Nonny's coach-house telephone is a
  // landline with no device skin; she owns no phone block, so she is not mapped. Maeve owns no block either.
  // Phone blocks in E5: owned by wes — mom (Tue 5:08/5:12 PM), hannah (her existing thread, Mon 5:20 AM), CORRECTIONS DESK
  // (Sun 12:04 AM item and the e5m3_desk reply), IMMY (FOOTNOTES) (Mon 12:10 PM and e5m5_immy; Wed 12:20 PM), fb (Dani's
  // profile picture, Wed); owned by caroline — reid (BBM, Sun 10:50 PM) and maeve (sms, Tue 1:04 PM).
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr', marcus: 'razr', connor: 'razr', ellen: 'razr',
                   brick: 'razr', immy: 'razr', gwen: 'razr', levi: 'razr', denny: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry', audra: 'blackberry', jim: 'blackberry', maggie: 'blackberry',
                   bitsy: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs', kyle: 'iphone3gs', kitty: 'iphone3gs' } },
  // Recap: written for the canon save only (STANDING RULE; plain entries, no conditionals on earlier choices).
  // Nine lines: eight S2E04, the last closing on S2E03's staircase. Quotes checked against s2e04_canon_digest.md.
  // Wes's knowledge only: no cut_blinds (Whitney's pad), no cut_audit (Dani's subtraction), no cut_north, no laundry
  // room (Ellen on the cordless; Nora and the dash). Nothing sealed: "not yet" is named only as "two words".
  // (The beat sheet's draft called the stairs "eleven days old"; the stairs were early Tue Dec 15, five days before Dec 20.)
  previously: [
    'Wednesday, an accounting final in a hall of three hundred. At the top doors, Reid Halloran, her camel coat over his arm and two coffees: “I’m serious about those beers. That’s a rough one, man.” “Kincaid.” “Whitlock.” You said: “Thanks, man. I mean it.” You did. That was the other difficulty.',
    'A porch, a space heater, a girl in a barn coat. “Who died?” “Nobody.” “Then who left?” You said: “Two people. Sort of. One left. One didn’t, exactly.” In the morning, eggs at a stove at six: “You don’t need my number. You need breakfast.”',
    'Thursday, 6:50 AM, in yesterday’s shirt and somebody else’s shampoo. Dani was on the stool. Her face did not do anything. She turned a page that did not need turning. On Friday you came in by the door by the dumpsters.',
    'Ballantine, a box marked THE FILE, and an A. Then Immy Daugherty, still arguing. “You argue like you’re rehearsing. I’d just like to know who it’s for.” You said: “Tonight? You.” “Liar. Kind, though.” She typed herself into your phone, IMMY (FOOTNOTES), and lent you her better edition, with a bus transfer from Madison in it. “January.”',
    'Friday, the far row of the Read lot, an empty space between two cars. You handed her a card in block capitals: HE IS, IN FACT, UPRIGHT. She laughed, not the one she keeps for rooms, and put it in the notebook. “It is under review.” Then: “The desk is aware it has no standing.” And: “I am jealous anyway. I find I don’t care for it.”',
    'You asked the desk which of the three it did not care for. “None of those are mutually exclusive.” “Smug is not a good look on you, Kincaid.” At 11:47 that night: *Smug was in fact a very good look on the source. The desk finds it does not care for that either. We do not regret the error.* You wrote back: “The source has no comment. The source is aware of what his face is doing.” *The desk is closed.*',
    'Saturday, a red light at the bypass. “I need twenty minutes the wrong way.” Ruth Ann Yoder: “I said toward. I did not say straight.” A marina, and your uncle Denny, with your father’s hands and nothing on his wrist. You said: “Come to Christmas Eve. Four o’clock. I’m asking.” “I’ll think on it. That ain’t a no.”',
    'Carmel. The hall whiteboard said, in green, *19 — DANI.* You wiped the name off yourself and left the number. Your mother saw you do it. At 5:40, face up on the hall table, Hannah Reyes: *you home? you eating?* You wrote *home. about to.* *good.* Nora read the name, and said nothing.',
    'At the table you said it in your own words: the national office, one answer on a form, on hold. “It’s the envelope.” Your father: “I’ve known for a week.” Your mother: “I didn’t raise a person whose mail I open.” “It’s question nine, Mom.” “Tomorrow. You’ll open it tomorrow.” Nora: “Does it have me in it?” “It has a question whose answer does.” And two words on a staircase, five days old, that nobody has mentioned since.'
  ],
  // New dossiers: Kitty Halloran and Maeve Halloran (seen in S1E10's Thanksgiving cutaway, never given dossiers; both
  // are on the page in E5's cut_tree, Maeve as a text thread). Spoiler-free, from what the player has seen: nothing of
  // June, flowers' purpose, the families' history or anything in leads §10. Nonny already has a dossier (S1E8/S1E9).
  // In-scene fx.cast refreshes in E5 (not duplicated here): maggie (pancakes), connor (calendar), kyle (marsh),
  // hannah (basement). Named on the page without a dossier: Mrs. Dolan (a tree customer).
  castIntro: ['kitty', 'maeve'],
  cast: {
    // ---- new ----
    kitty:     { name: 'Kitty Halloran', role: 'Reid’s mother · Winnetka',
                 bio: 'Kathleen. Soft, kind-eyed, and never without a glass; came into the Whitlocks’ hall at Thanksgiving with one already in her hand from the car. Caroline’s mother wears the pearls because Kitty will count them. Lunches with Meredith Whitlock at the club, at the window table.' },
    maeve:     { name: 'Maeve Halloran', role: 'Reid’s sister · 16 · Winnetka',
                 bio: 'The youngest Halloran. Texts in capitals, mostly about dresses. At Thanksgiving she attached herself to Caroline’s arm and did not let go: “CARE.”' },

    // ---- existing characters: updated with what the player learned in S2E04 (the canon save). Nothing from S2E05. ----
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a camel coat, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend; Reid calls her “Care.” Writes briefs for the Indiana Daily Student, no byline, and runs a Corrections Desk of one. Drove up Fee Lane at a quarter to two in the morning and stayed on the landing until 4:40: “I have you.” “Not yet.” Took his card in block capitals across a parking space at arm’s length, laughed the laugh she does not keep for rooms, and filed it in the black notebook: “It is under review.” “The desk is aware it has no standing.” “And I am jealous anyway. I find I don’t care for it.” “None of those are mutually exclusive.” Does not want a name: “Names are how one starts a file.” Files from Illinois for three weeks, on Central time, behind one white headlight and one yellow. In public: “Kincaid.”' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk',
                 bio: 'From Merrillville, up in the Region: a bi-level off exit 253, a nonna who says “He eats,” seven kinds of fish on Christmas Eve. Works doubles at the front desk with the brass key to a guest binder that locks. Ended it on the loading dock on a Monday at four, kindly: “You didn’t do nothing. I’m gonna say that a lot.” “I ain’t built with a reverse.” Is staying all four years. No texts, no calls, until January: “You’ll know, ’cause I’ll tell you.” Was on the stool at 6:50 on a Thursday morning when he came in, and turned a page that did not need turning. Keeps a sentence of his in the drawer with the peppermints; the jar is back on her side of the hatch. Gave Ellen Kincaid’s buckeyes a nine. She doesn’t give nines.' },
    hannah:    { name: 'Hannah Reyes', role: 'Freshman · Forest Quad',
                 bio: 'From Carmel. Wes’s girlfriend from sophomore fall until a dock in July. Nursing; runs at six; takes a pulse without asking. Cited for calling 911 for Paige Lindner; a diversion, a fee and a Saturday class. Starts EMT in January. Ended it with Marcus Hale the Sunday of Thanksgiving: “It was a clean break.” Texted the Kincaid hall table at 5:40 on the nineteenth: *you home? you eating?* Got *home. about to.* Answered in under a minute, in one word: *good.*' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate, from Indianapolis; a walk-on, number 00. Went down on a tilt table at minute fourteen, with Wes in the chair: vasovagal. “A reason ain’t a lie. A lie is when there’s not one.” Clocked the shampoo on a Thursday morning: “That ain’t your shampoo.” “No.” “Okay. I ain’t the binder. But the binder’s got a desk, Kincaid.” Carried the last box down with the catcher on top, and dresses through the break with the team. His father drives down to sit in Assembly Hall: “Dress ain’t play. Dress is dress.” Two eggs, every day. He has witnesses.' },
    teo:       { name: 'Teo Villarreal', role: 'Freshman · Briscoe 4 · Phi Lambda Nu pledge',
                 bio: 'From East Chicago. Calm, quiet, and always standing somewhere with a sightline to the door. Runs the Lambda Nu kitchen off a can ledger. Wes is his emergency contact. Came to the bunker with a grilled cheese in foil and said nobody sent him. Carries the clippers in his pocket as a deterrent. Tore a bagel in half in checkout week: “Switzerland is closed on the subject. Eat.” And, at the door, a fist on the frame twice: “Switzerland is closed for the holidays. Reopens the eighth.”' },
    tack:      { name: 'Lyle Tackett', role: 'Phi Lambda Nu · Senior',
                 bio: 'Twenty-four, Army, with eastern Kentucky in his voice and a University of Kentucky cap on his head. Has a daughter, Kaylee, four, in Clarksville. Calls Wes “Catcher.” Holding Brick to the first Monday in January. “Watch check.” “On.” Staying in Bloomington over the break, packing a duffel for nowhere. Keeps a square cream envelope from Pikeville, Kentucky, unopened, stood against the lamp by the cot. Asked who was in Pikeville, he gave one answer: “Bobby’s mother.” “That’s all the asking you get till Christmas. You can ask again Christmas.”' },
    lincoln:   { name: 'Lincoln Zhou', role: 'Freshman · Briscoe 4',
                 bio: 'From Wenzhou. Arrived with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS. Has kept the Tuesday study room’s minutes since October. Owes Jim Kincaid forty dollars a month from January for a camera. Did Wes’s accounting for a day, at terms. Spending the break in Carmel because Ellen Kincaid said so: “I will not refuse a mother. I have one.” Rode down behind the driver with the rice cooker belted in beside him: “It is not luggage. It is a passenger.” Photographed thirty-one shrink-wrapped pontoons and a man with no watch. Has the Kincaids worked out as a parliamentary system: “Wes is the weather. Everybody watches the weather. Nobody votes on it.” Scores the floor’s jokes aloud. “LAUGH?”' },
    sully:     { name: 'Brendan “Sully” Sullivan', role: 'Freshman · Briscoe 4 · Phi Lambda Nu pledge',
                 bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, a scar through one eyebrow, a knee brace worn like a decoration, the Sox hat. Four sisters; a father who is a sergeant. Elected Lord of Misrule and crowned the Queen himself. Came to find Wes, as he said he would, standing in the middle of the hall with no wall to lean on: “She was a queen, kid. I crowned her. I don’t crown easy.” Put an inch-and-a-half plastic horse, one leg up, in his pocket: “Hold that till January. I want it back.” Telling his mother the rest in the van, on the Skyway, where she can’t leave.' },
    ruthann:   { name: 'Ruth Ann Yoder', role: 'Freshman · Read Center · Caroline’s roommate',
                 bio: 'From LaGrange County. Nursing. Cannot tell a lie and can tell when she hears one. The amount she is afraid of Wes is “smaller than a walk on ice. It is not yet smaller than a car.” Asked to be driven not home but toward it, and allowed twenty minutes the wrong way: “I said toward. I did not say straight.” Brought her mother’s apple butter for Ellen Kincaid. Kept track of the first laugh she heard from him in December. On the quiet mile past Martinsville: “I am telling you nothing. That is also arithmetic.” Read the whiteboard, and said so: “I am sorry about the board.”' },
    levi:      { name: 'Levi Yoder', role: 'Ruth Ann’s father · Yoder Pallet, Topeka, Ind.',
                 bio: 'Builds pallets, and his hands say so. Comes in from the yard with his hat in his hands. Was at the Kincaid curb before the Accord was, in a white Ford with a lumber rack. Shook Jim Kincaid’s hand for a long time, and Jim let him. Has set one bone himself, in the shop, with a board and a belt. “Straight.” “Then you did it right.”' },
    nora:      { name: 'Nora Kincaid', role: 'Sister · 16 · Carmel',
                 bio: 'Deadpan, scorched, and never without a camera; shoots Tri-X in the darkroom their father plumbed. Called Dani “Hot dog girl,” and was called “Scary one” back. In the lot at Kentucky: “Don’t mess that up.” Was told he didn’t mess it up; it ended anyway. *ok. i believe you. that’s worse.* Lifted her chin a quarter inch at the door, which in Nora is a parade. Read Hannah Reyes’s name on his phone on the hall table and said nothing about it. At the table, about an envelope from Ohio: “Does it have me in it?” “It has a question whose answer does.” “Huh. Okay. Not tonight.”' },
    jim:       { name: 'Jim Kincaid', role: 'Father · Carmel',
                 bio: 'An orthopedic surgeon who brought his own hex key and laminates his jumper-cable instructions. Told Wes about his own father’s windowsill on Sample Street. Heard “She ended it. Monday. She was kind about it” on the phone between cases: “She would be.” “That’s the harder kind. I’m sorry, son.” At the table, when the envelope was said aloud: “I’ve known for a week. I asked him to say it here, and he has.” And to his wife: “I’m sorry it was a week, El.” Took two tries to hang a wrench when he heard who had been asked to Christmas Eve.' },
    ellen:     { name: 'Ellen Kincaid', role: 'Mother · Carmel',
                 bio: 'Runs move-in day off a clipboard and teaches *Hamlet.* Says “be good,” not “be careful.” Writes who is coming on the hall whiteboard, by date. Took her own tape off a Tupperware in one piece and put it in her cardigan pocket. Asked one question at the table, and it was not why: “Is Dani all right?” “And you?” Has dusted around a certified letter with a green sticker for eight days and will not open it: “I didn’t raise a person whose mail I open. Tomorrow. You’ll open it tomorrow. Tonight you’ll eat.”' },
    teddy:     { name: 'Teddy Kincaid', role: 'Brother · 11 · Carmel',
                 bio: 'Youngest Kincaid. Knows every IU roster back to 1976 and does Kentucky by height. Printed THEODORE in the Briscoe binder and, in the comments column, *#1 FAN OF BOOKER.* Writes the important things on his forearm: Lincoln, five feet seven inches without shoes; above that, that Isaiah dresses. Says grace at the speed of a box score, with a transistor in his lap.' },
    denny:     { name: 'Denny Kincaid', role: 'Uncle · a marina on Lake Monroe',
                 bio: 'Jim’s younger brother. Fixes outboards and winterizes pontoons twenty minutes south of campus. Drinks his coffee out of a Thermos. Has never worn a watch. “You can’t fix an engine by being mad at it.” “Your dad put his in an operating room. I put mine in a bar in Mishawaka. Where you gonna put yours?” Was asked to Christmas Eve, four o’clock, for the first time since Reagan: “I’ll think on it. That ain’t a no.” Left a voicemail at the house that night, eleven seconds long: “Tell Ellen I can’t bring nothing. I don’t cook.”' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Was at the top doors after the accounting final with her coat over his arm and two coffees, and put the coat on her himself. “I’m serious about those beers. That’s a rough one, man.” Carried a message to G and says he is out of it now. Invited Wes up to Indy over the break.' },
    kyle:      { name: 'Kyle Brandt', role: 'IU · Carmel',
                 bio: 'Played ball in Carmel with Wes. Loud, glad and blind in the same direction; a boy who has always wanted to show you things. Carries a little silver Canon PowerShot and tags everybody. Wrote on Wes’s wall with seven O’s: *NOOOOOOO. dude. NO. call me.* Is hosting New Year’s Eve at his house, and has Wes down as a Maybe.' },
    immy:      { name: 'Immy Daugherty', role: 'Sophomore · Lowell’s seminar',
                 bio: 'Imogen. Twenty, from Madison, down on the river. A thermos, a cardigan gone at one elbow, hair she cuts herself, and a pencil she keeps patting for. Read Wes’s footnotes and has notes. Lives in a Collins single with books stacked by century and a kettle on a dictionary. “Your man in the snow is a painting, Kincaid.” “You argue like you’re rehearsing. I’d just like to know who it’s for.” Kept his paperback and lent him her Morrow Caulaincourt, 1935, with a Madison bus transfer for a bookmark: “That’s how lending works, Kelley. January.” In his phone as IMMY (FOOTNOTES).' },
    gwen:      { name: 'Gwen Mallory', role: 'SPEA ’09 · Denver',
                 bio: 'Twenty-two, from Terre Haute. A man’s barn coat gone pale at the seams and a low voice. Carried Colin Ambrose through freshman-year calculus. Reads water: likes knowing where it stops. Asked on a porch who had left, and let the answer be two. Made eggs at six and did not give him her number: “You don’t need my number. You need breakfast.” “Go be that.” Gone to Denver.' },
    lowell:    { name: 'Dr. Adrian Lowell', role: 'History · honors seminar, Ballantine Hall',
                 bio: 'Fifties, corduroy, reading glasses on a high bald forehead. Teaches sitting on the table and asks one question: forces or people. Read Wes’s last page standing up: “A hundred and ninety-seven years ago today, Mr. Kincaid.” Took a box of files and gave back a red A, with a pencil note: *The date. Barely. Spring?* “You are enrolled in my spring section, Mr. Kincaid. I checked.”' },

    // ---- phone thread / from ids used in S2E05 that are not cast ids (or not castIntro'd) ----
    'IMMY (FOOTNOTES)': { name: 'IMMY (FOOTNOTES)' },
    'CORRECTIONS DESK': { name: 'CORRECTIONS DESK' },
    mom:                { name: 'Mom' },

    // ---- carried from S2E04 and earlier, repeated so old threads keep their names when earlier episodes are not loaded ----
    kyle_brandt:        { name: 'Kyle Brandt' },
    'Tack':             { name: 'Tack' },
    'Teo':              { name: 'Teo' },
    'Kristen (RA)':     { name: 'Kristen (RA)' },
    'Brent Mahoney':    { name: 'Brent Mahoney' },
    'Colin Ambrose':    { name: 'Colin Ambrose' },
    'Rhett Strand':     { name: 'Rhett Strand' },
    'Gina Castellano':  { name: 'Gina Castellano' },
    '(847) 555-0142':   { name: '(847) 555-0142' },
    dad:                { name: 'Dad' },
    'Dani (5)':         { name: 'Dani (5)' },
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
  order: ['cold_open','pancakes','kitchen','garage','calendar','cut_gravel','desk_il',
          'garage_mon','darkroom','cut_counter','cut_coach',
          'cut_tree','marsh','camry','basement','call_tue','cut_backstairs',
          'wed_am','cut_buick','kitchen_hannah','driveway','nora_asks','call_wed',
          'cut_log']
});
