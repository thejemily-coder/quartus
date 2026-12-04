HEADER({
  id: 's2e04', season: 2, number: 4,
  // Public title "The Nineteenth": the S2E03 end card promised it to the player (*Next: "The Nineteenth."*, cut_clipboard),
  // and the beat sheet §0 uses it. season2_shape_PUBLIC.md listed the neutral working title "Last Day"; the end card
  // governs, and the shape file's E4 row was reconciled to "The Nineteenth" at assembly so all three agree.
  title: 'The Nineteenth', subtitle: 'No standing.',
  airDate: '2009-12-16',
  // phones: s2e03's map, plus immy, gwen, levi and denny (no phone block is owned by any of them in E4).
  // Every phone block in E4 is owned by wes. Threads: CORRECTIONS DESK (the Friday 11:47 PM correction and the reply),
  // hannah (her existing thread: the 5:40 PM text and the 8:52 PM answer), mom (Saturday 8:52 AM), FOUR NORTH (new:
  // the floor's group text, Thursday 5:04 PM), fb (Kyle Brandt's NYE event). No Dani thread. Gwen is not in his phone.
  // Immy's number goes into his phone on the IMMY road as *IMMY (FOOTNOTES)*, but she sends nothing in E4 (her first
  // text is E5's), so no Immy thread is opened here.
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr', marcus: 'razr', connor: 'razr', ellen: 'razr',
                   brick: 'razr', immy: 'razr', gwen: 'razr', levi: 'razr', denny: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry', audra: 'blackberry', jim: 'blackberry', maggie: 'blackberry',
                   bitsy: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs' } },
  // Recap: written for the canon save only (STANDING RULE; plain entries, no conditionals on earlier choices).
  // Nine lines, all S2E03 but the last (which carries the S2E02 calendar: the final, the nineteenth, the letter, and
  // Jim's unreturned Monday call from S2E03). Every quote checked against s2e03_canon_digest.md. Wes's knowledge only:
  // nothing from the cutaways (no kettle, no Jimmy, no clipboard, no Hutch, no Dani's status at 6:09). Nothing sealed:
  // the eighth item is named only as "an eighth" and the embargo only as "one thing you were asked not to carry";
  // no laugh, no window, no aid-letter-at-the-table, no "yet" read aloud.
  previously: [
    'Monday, four o’clock, the loading dock. Out of her pockets, one at a time, she gave you back seven things you had told her, and then an eighth. She said a name, once. You said: “I meant it. Yesterday. I’m with you.” “I know you are. That’s the part I can’t stand.”',
    '“No texts. No calls. Not your sad face at my desk. You walk past, I’m a clerk.” Until January: “You’ll know, ’cause I’ll tell you.” You got one sentence. “You were never the thing before anything.” “That one I’m keeping. That goes in the drawer with the peppermints.”',
    'The bunker. Brick broke the seal on a bottle: “This one’s on nobody.” Tack: “Watch check.” “On.” “Then drink sitting down.” He asked whether she gave you a reason. You gave him half of it. “You answered a different question.”',
    'Fee Lane, a quarter to two in the morning. A Saab pulled alongside. “Get in the car, Kincaid.” You said: “She broke up with me.” She said nothing at all. At the desk she spelled her own name into the binder and corrected the time. “It’s 1:53.”',
    'The fourth-floor landing. Her arm round your shoulders, her hand in your hair. “I have you.” You told her why, straight: “The main thing is she thinks I’m in love with you.” She asked for the wording. You gave it to her, all but one thing you were asked not to carry. “Then don’t.”',
    'Four inches. Her hand on your jaw. “Not yet.” You said: “Okay.” “That is your whole vocabulary.” At 4:40, at the lobby door: “Wes. Drink some water.”',
    'Tuesday the elevator doors opened on four and Dani was in it, with a laundry basket. You stepped back and let them close. Your sister: *ok. i believe you. that’s worse.* Reid Halloran: *beers on me when we’re back.* You said: “Thanks, man.”',
    'Wells, a table with three chairs. Lincoln, in the middle one: “Two present. One absent. The chair is concerned.” At 11:58 PM, the desk: *Correction: An item filed early Tuesday ran to two words; the desk stands by the second.* You wrote back one word. “Noted.”',
    'Still on the calendar: an accounting final, Wednesday at eight. Your father called Monday night; you have not called back. And Saturday the nineteenth, in Carmel, a green-stickered letter from Ohio on the hall table. Your father: “You’ll tell her yourself, on the nineteenth, at the table.”'
  ],
  // New dossier: Gwen (unlocked at the top, spoiler-free: who Colin says she is on the porch, nothing of Wednesday night).
  // Levi Yoder (S1E8) and Denny Kincaid (S1E8) already have dossiers; Immy (S2E01) too. Denny's bio is refreshed in
  // scene by marina's fx.cast on the GO road only. Named on the page without a dossier: Trevor (desk clerk), Jess.
  castIntro: ['gwen'],
  cast: {
    // ---- new ----
    gwen:      { name: 'Gwen Mallory', role: 'Senior · SPEA · a friend of the house',
                 bio: 'Twenty-two, from Terre Haute. A man’s barn coat gone pale at the seams, a SPEA lanyard in the pocket, a low voice. Carried Colin Ambrose through freshman-year calculus and has been on the Lambda Nu porch every December since. Graduates Friday.' },

    // ---- existing characters: updated with what the player learned in S2E03 (the canon save). Nothing from S2E04. ----
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a camel coat, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend; Reid calls her “Care.” Writes briefs for the Indiana Daily Student, no byline. Runs the Tuesday study room at Wells off a clipboard: *Kincaid, W. (+2).* Drove up Fee Lane behind him at a quarter to two in the morning: “Get in the car, Kincaid.” Signed the Briscoe binder in her own name and corrected the clock: “It’s 1:53.” Stayed on the fourth-floor landing until 4:40. “I have you.” Asked for the wording, and did not ask the follow-up. At two inches: “Not yet.” At the door: “Wes. Drink some water.” Sent no regrets to Lincoln’s review, or to Wells. The desk stands by the second word. In public: “Kincaid.”' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk',
                 bio: 'From Merrillville, up in the Region: a bi-level off exit 253, a nonna who says “He eats,” seven kinds of fish on Christmas Eve. Works doubles at the front desk with the brass key to a guest binder that locks. Ended it on the loading dock on a Monday at four, kindly, with the case out of her pockets: “You didn’t do nothing. I’m gonna say that a lot.” “I ain’t built with a reverse.” Gave back his lanyard and the Tupperware, washed. Has a letter from financial aid; she is staying all four years. No texts, no calls, until January: “You’ll know, ’cause I’ll tell you.” Kept one sentence of his for the drawer with the peppermints. “I’m gonna make you sign for things.”' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate, from Indianapolis; a walk-on, number 00. Went down on a tilt table at minute fourteen, with Wes in the chair: vasovagal. “A reason ain’t a lie. A lie is when there’s not one.” Dressed against Kentucky and did not play. Left an orange Gatorade on the desk with a note in double-traced capitals: *DRINK. I don’t know what happened. I know something did. — 00.* Asked once whether Wes was alone on the stairs, and took “No” for an answer: “Okay. That’s yours. I ain’t the binder.” Two eggs, over medium. “I am not letting you fail a class over a feeling.”' },
    teo:       { name: 'Teo Villarreal', role: 'Freshman · Briscoe 4 · Phi Lambda Nu pledge',
                 bio: 'From East Chicago. Calm, quiet, and always standing somewhere with a sightline to the door. Runs the Lambda Nu kitchen off a can ledger. Wes is his emergency contact. Came to the bunker with a grilled cheese in foil, said nobody sent him, and sat on the cot in his coat till eleven. Split his plate in the dining hall: “I’m Switzerland. Switzerland don’t carry mail. Eat something.” “Switzerland has an army.” “Yeah, and it stays home.”' },
    tack:      { name: 'Lyle Tackett', role: 'Phi Lambda Nu · Senior',
                 bio: 'Twenty-four, Army, with eastern Kentucky in his voice and a University of Kentucky cap on his head. Has a daughter, Kaylee, four, in Clarksville. Calls Wes “Catcher,” and gave him a two-inch plastic catcher at the Saturnalia: “They only had the one position.” Holding Brick to the first Monday in January. “Watch check.” “On.” “Then drink sitting down.” Counted a third of a bottle and took the rest. “That kind you can hit. This kind you just got.” Heard half a reason and said so: “You answered a different question.” Wants a text with a one in it when you’re in your building, so he ain’t gotta read.' },
    lincoln:   { name: 'Lincoln Zhou', role: 'Freshman · Briscoe 4',
                 bio: 'Arrived with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS. Has kept the Tuesday study room’s minutes since October. Owes Jim Kincaid forty dollars a month from January for a camera. Did Wes’s accounting for a day: “This is not a gift. It is a loan, at terms.” Lent him a nine-page Supplement with somebody’s blue annotations in it. Came to Wells for the chairs, and photographed three of them with nobody in them. “Tonight I am the chair.” Scores the floor’s jokes aloud. “LAUGH?”' },
    sully:     { name: 'Brendan “Sully” Sullivan', role: 'Freshman · Briscoe 4 · Phi Lambda Nu pledge',
                 bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, a scar through one eyebrow, a knee brace worn like a decoration, the Sox hat. Four sisters; a father who is a sergeant. Elected Lord of Misrule by acclamation and crowned the Queen himself. “Kincaid is alongside.” Said it through a door, with the Bears on the radio: “I heard, kid. She was a queen. I crowned her myself.” And: “I got a thing. I’ll come find you.”' },
    tanner:    { name: 'Tanner Hollis', role: 'Freshman · Briscoe 4 · Zeta Chi pledge',
                 bio: 'From Evansville. Shakes hands like a candidate and carries a pocket Constitution. Came to Wes’s door with two little holes in his collar where a pin went, and said his half standing up. “It isn’t me now. Somebody’s still writing things down.” Asks before he laughs now, and got the first laugh out of Wes in daylight: “I’m real good at not saying nothing now. I got references.” “She was fair.”' },
    juice:     { name: 'Jason “Juice” Park', role: 'Freshman · Briscoe 4 · Zeta Chi pledge',
                 bio: 'From Fishers. The best hair on the floor and a habit of doing the math out loud, on napkins. Drinks to a count now. Keeps the lounge in clementines and Red Bull, built into a pyramid. Was told by Teo that his head would be shaved: “He had the clippers *plugged in.*” “She was always straight with me.”' },
    brick:     { name: 'Brick', role: 'Phi Lambda Nu · Pledge educator',
                 bio: 'Wide, friendly, with a whistle on a lanyard and a left ear like a dried apricot. Runs the cleanest pledge program in the Big Ten. Said “Columbus. That’s on me,” and was told who sent it. Got a text from G: *we’ll talk about 2007 in the new year.* Standing up in January, with Wes beside him. Broke the seal on a bottle of Evan Williams on a Monday night in finals week and set it on the bar: “This one’s on nobody.”' },
    rhett:     { name: 'Rhett Strand', role: 'Phi Lambda Nu',
                 bio: 'Beautiful, rumpled, and drinking champagne out of a Solo cup. Keeps the chapter’s minutes in grease pencil on the bar mirror: *FUTON (Kincaid),* under *DOOR (Kincaid),* and, under both, *The Queen has kissed a pledge. So noted. Nothing may be held against her.* Made thirty red felt caps with a glue gun. Offered the standard consolation: “Plenty of fish, Kincaid.” Was thanked for it.' },
    colin:     { name: 'Colin Ambrose', role: 'Phi Lambda Nu · Senior',
                 bio: 'Tweed over a T-shirt; refers to himself as the chair and runs chapter with a croquet mallet. Took the call from Columbus and wrote it down fair: “the paraphrase is where the lying starts.” Read the house a letter about six thousand four hundred and ten dollars and the thirty-first of January. Ruled that the Saturnalia predates the national by nineteen hundred years. Sent, in finals week: *Tack tells me nothing, which tells me something. The chapter room is quiet and has a couch. No questions will be put. — C.A.*' },
    nora:      { name: 'Nora Kincaid', role: 'Sister · 16 · Carmel',
                 bio: 'Deadpan, scorched, and never without a camera; shoots Tri-X in the darkroom their father plumbed. Called Dani “Hot dog girl,” and was called “Scary one” back. Shot thirty-six frames at Assembly Hall, nearly all of them of the row: “She’s good in black and white. She’s got edges.” In the lot: “Don’t mess that up.” Texted at seven in the morning: *she was good.* Was told he didn’t mess it up; it ended anyway. *ok. i believe you. that’s worse.*' },
    jim:       { name: 'Jim Kincaid', role: 'Father · Carmel',
                 bio: 'An orthopedic surgeon who brought his own hex key and laminates his jumper-cable instructions. Told Wes about his own father’s windowsill on Sample Street, and fourteen birdhouses. Signed the Briscoe binder because a desk girl told him guests sign. Was told about a letter from Ohio, by a bumper, in three sentences. “You’ll tell her yourself, on the nineteenth, at the table. I’ll have known for a week, and I’ll say so when you do.” Called on a Monday night at 7:40, and has not been called back.' },
    ellen:     { name: 'Ellen Kincaid', role: 'Mother · Carmel',
                 bio: 'Runs move-in day off a clipboard and teaches *Hamlet.* Says “be good,” not “be careful.” On the whiteboard in the hall: *19 — DANI.* Sent a Tupperware to Bloomington marked *DANI — return on the 19th.* She wants a reason; that is how she does it. Signed for a certified letter with a green sticker and has not opened it. Saw Facebook, and is not going to call until he does.' },
    maggie:    { name: 'Maggie Kincaid', role: 'Sister · the oldest',
                 bio: 'The first of the five Kincaids. The Accord was hers before it was Connor’s. Came in at five to five in scrubs and said, “Finally.” Said, to her plate, during grace: “You were not getting used to it.” Passed along, on Facebook, what their mother would not say herself: “Mom saw. She’s not going to call till you do.”' },
    kyle:      { name: 'Kyle Brandt', role: 'IU · Carmel',
                 bio: 'Played ball in Carmel with Wes. Loud, glad and blind in the same direction; a boy who has always wanted to show you things. Carries a little silver Canon PowerShot and tags everybody. Wrote on Wes’s wall at 8:51 in the morning, with seven O’s: *NOOOOOOO. dude. NO. call me.* Has not been called.' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Carried a message from G to Wes and Wes’s answer back, and asked if it was a bet. Promised Isaiah Booker a section. Texted, from a number Wes has not saved: *heard about you and desk girl. brutal, man. beers on me when we’re back.* And: *whatever that thing with G was, i’m out of it. not my circus.*' },
    immy:      { name: 'Immy Daugherty', role: 'Sophomore · Lowell’s seminar',
                 bio: 'Imogen. Twenty, from Madison, down on the river. A thermos, a cardigan gone at one elbow, hair she cuts herself, and a pencil she keeps patting for. Read Wes’s footnotes and has notes. Beat him on Smorgoni, narrowly: “Your witness is in the sleigh.” “I asked for the snow.” In the exam room, when Lowell read his last page aloud, she lifted one finger off her pencil at him. He lifted one back.' },
    lowell:    { name: 'Dr. Adrian Lowell', role: 'History · honors seminar, Ballantine Hall',
                 bio: 'Fifties, corduroy, reading glasses on a high bald forehead. Teaches sitting on the table, stopped taking attendance in 1998, and asks one question: forces or people. Set the final as one line: *Find a man who was still standing in the snow. Say why.* Read Wes’s last page standing up. “A hundred and ninety-seven years ago today, Mr. Kincaid. I wondered who would notice.” “I didn’t until just now.” “That still counts. Barely.”' },

    // ---- phone thread / from ids used in S2E04 that are not cast ids ----
    'FOUR NORTH':       { name: 'FOUR NORTH' },
    'CORRECTIONS DESK': { name: 'CORRECTIONS DESK' },
    kyle_brandt:        { name: 'Kyle Brandt' },
    mom:                { name: 'Mom' },
    hannah:             { name: 'Hannah Reyes' },

    // ---- carried from S2E03 and earlier, repeated so old threads keep their names when earlier episodes are not loaded ----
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
  order: ['cold_open','final_doors','wed_noon','porch_gwen','gwen',
          'desk_thu','thu_day','bus_stop','bunker_card','lowell_box','immy','avatar',
          'fri_am','read_lot','cut_blinds','cut_audit','cut_north','correction_two',
          'load_out','sr46','marina','accord','cul_de_sac','table','cut_laundry']
});
