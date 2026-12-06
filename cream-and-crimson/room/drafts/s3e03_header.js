HEADER({
  id: 's3e03', season: 3, number: 3,
  // Public title "Statement": the S3E02 end card promises it (END OF EPISODE TWO. Next: “Statement.”, checked in the
  // assembled game/episodes/s3e02.js), season3_shape_PUBLIC.md row 3 reads "Statement", and s3e03_beats.md ruling 1 / §0
  // uses it. All three agree. Subtitle from the beat sheet §0. number: 3 (engine: "S3 · E3"; the beat sheet §0 has 3).
  // airDate = the beat sheet's 2010-01-19: the episode's week opens Tue Jan 19 (cold_open's ninety-second flash is Wed
  // Jan 20, 9:41 PM, then "FORTY HOURS EARLIER" to Tue 5:15 AM, where the cold open is actually played).
  // S3 meter caps (season3_bible.md §5.1): romance meters (caroline.bond/tension/trust, dani.bond/trust, hannah.bond/line,
  // kelsey.bond/trust) cap 30; every other 0-N meter caps 20 (incl. dani.anger, new this episode); wes.want -12..+12;
  // wes.belief -5..+5; wes.temperFloor 0-5. Counts uncapped: wes.asks, otr.played, caroline.paid, kelsey.ledger,
  // calls.count, backWay. E3 award stops: caroline.bond/tension/trust 18; ruthann.bond 13; kelsey.bond 8; hannah.bond 15.
  // The engine does not clamp; every award in the parts carries its own clamp.
  title: 'Statement', subtitle: 'No determination at this time.',
  airDate: '2010-01-19',
  // phones: s3e02's map unchanged (lincoln stays iphone3gs as shipped; the beat sheet's 'razr' for him is not followed).
  // Every phone block in E3 is owned by wes: CORRECTIONS DESK (sms; the Tue/Wed/Fri/Sat/Sun desk calls are app 'call' in
  // that thread's name), KELSEY (SCOREBOARD), SULLY (twenty-two to twenty-seven), hannah (her existing thread: 40, the
  // Wednesday minor, 1, 11), IMMY (FOOTNOTES) (Tuesday's capitals; the DON'T GO call is app 'call' there), nora (her
  // existing thread, Sunday) and Home (Teddy on the house line, app 'call', the thread S1E09 opened).
  era: { phone: 'iphone3gs', social: 'fb2009',
         phones: { caroline: 'blackberry', dani: 'razr', hannah: 'razr', reid: 'blackberry', kelsey: 'razr', teddy: 'razr',
                   ruthann: 'razr', kasia: 'razr', sully: 'razr', isaiah: 'razr', teo: 'razr', bernie: 'razr', tack: 'razr',
                   brandi: 'razr', nora: 'razr', julie: 'razr', reggie: 'razr', marcus: 'razr', connor: 'razr', ellen: 'razr',
                   brick: 'razr', immy: 'razr', gwen: 'razr', levi: 'razr', denny: 'razr', owen: 'razr',
                   juice: 'blackberry', tanner: 'blackberry', drew: 'blackberry', graham: 'blackberry', meredith: 'blackberry',
                   bigtom: 'blackberry', strickland: 'blackberry', audra: 'blackberry', jim: 'blackberry', maggie: 'blackberry',
                   bitsy: 'blackberry', purvis: 'blackberry',
                   whitney: 'iphone3gs', lincoln: 'iphone3gs', naveen: 'iphone3gs', rhett: 'iphone3gs', cole: 'iphone3gs',
                   jimmy: 'iphone3gs', kitty: 'iphone3gs', maeve: 'iphone3gs' } },
  // Recap: canon save only (STANDING RULE; plain strings). Nine lines, all S3E02, in the order Wes lived them, on-path
  // branches e2c1_eighth#0 (kRematch 'played': eight-nothing), e2c2_gonnabe#3 (the form), e2c3_catch#0 ("That's one.
  // Eight-one."), e2c4_after#1 ("Sunday?"), e2c5_minute#0 (said why), e2c6_quiz#0, e2c7_dusk#0, e2c8_brothers#2,
  // e2c9_second#0 + e2m8_hall#2 (the Hall), e2c10_pace#1 ("Good."), e2c12_different#1, e2c11_dani#0. Every quote checked
  // against the assembled s3e02.js (curly quotes; Hannah's texts keep their straight apostrophes as shipped).
  // NOT used from the beat sheet's draft recap: "I'll ask you again. I ask stuff twice." (that line is on e2c2's
  // non-canon "I don't know" road, not on the canon 'form' road) and "until you stopped counting" (canon is eight-nothing).
  // Wes's knowledge only: no cutaway, nothing from E3, no sealed noun.
  previously: [
    'The A-D-Tau exchange. A freshman in A-D-Tau sky blue and a yellow scarf beat you at flip cup seven straight, set her cup upside down and laid one finger on it: “Scoreboard.” You said: “Best of fifteen.” “Oh, *bud.*” You played the eighth and lost that too. “Eight-nothing. But a *close* eight-nothing.” Her name was Kelsey.',
    'An hour under the stairs, by the one radiator that works. She asked what you were gonna be, and you told her there was a form in your coat. “Then keep the form in your coat till you do.” She is going to be Miss Arnett, room nine, “and I’m gonna be *so* good at it.” She typed herself into your phone: KELSEY (SCOREBOARD).',
    'On the walk to the bus her boot went on the bad square, four from the curb, and you had her elbow before her knee got there. “That’s one. Eight-one.” Then she kissed you, and forty girls hammered on the bus windows.',
    'At the side door at Teter: “Okay. That’s the first one. That’s all of tonight.” You asked: “Sunday?” “Then yes. I’ll bring the Sunday. You bring you.”',
    'At 12:31 the desk rang twice. You said why: a game, seven to nothing, and a walk home. “The desk approves of her. Enter the score in full and the walk as a courtesy.” Then you examined it on page nineteen, forty years of presidents, from the step with the penny. Thirty-eight for forty.',
    'Saturday at dusk the house went to candles, and you stayed on the rail and heard it sing. Sully came out with a pin on his shirt, and you put out a hand. “Nineteen,” he said. He did not say it as a number.',
    'Sunday, Assembly Hall, down five in overtime: “It’s two minutes. That’s a lot.” 81-78. Then her loft at Teter, under a lamp: “I’m fun. I’m not fast.” You said: “Good.” “*Good?* Bud. You’re supposed to at least look sad.”',
    'Monday at 7:25 you came into Briscoe by the loading dock, your third morning at that door. You sent Hannah 22. “22. you sound different. it\'s a number, i know. still.” You said you would tell her Saturday. “saturday. i run at 9. come after, i\'ll be gross and honest.”',
    'Dani took a holiday shift. You gave her the exchange as a function: eleven tables, a dog in a bow tie, seven straight. “It’s a *cup,* Carmel.” She did not ask who. “Somebody’s havin’ a good semester,” she said, to Mr. Pike.'
  ],
  // castIntro: none (beat sheet §0: "No new dossier this episode"). Bree, Shayna, Trevor, Kristen, Pike and the gray team
  // get no dossier. Existing bios below are updated with what the player learned in S3E02 on the canon save (Wes's
  // knowledge; no cutaway; nothing from E3). Ruth Ann's E3 line ("Serves underhand. Did warn them.") is NOT here (it would
  // be a spoiler at the episode open); wildermuth_first adds it with an fx.cast set right after "I did warn them."
  castIntro: [],
  cast: {
    // ---- existing characters: what the player learned in S3E02 (the canon save). Nothing from S3E03. ----
    kelsey:    { name: 'Kelsey Arnett', role: 'Freshman · Teter · A-D-Tau pledge · home in Franklin',
                 bio: 'From Franklin, Indiana, south of Indy: a courthouse, a college and a Dairy Queen, in that order. Fifth of five, “the caboose”; carried round the house like a football till she was twelve (“Travis says that’s why I can jump. He says I owe the floor”). Her sister Linds is a senior in her house and left the room when her name came up. Her father does furnaces, and when one is past saving he will not say it is dead: “She’s tired.” Elementary ed: “I’m gonna be Miss Arnett, room nine, and I’m gonna be *so* good at it.” Outside hitter, all-conference, “but it’s Indiana, there’s like nine conferences.” Calls the game while she plays it, in the announcer’s voice, and calls you “bud” and “rookie.” Beat you at flip cup eight-nothing (“a *close* eight-nothing”). Knows there is a form in your coat: “Then keep the form in your coat till you do.” Kissed you on the bad square in front of a bus. Rooms with Bree Novak, who has a Post-it treaty and counts to thirty. “I’m fun. I’m not fast.” Was homesick in September for exactly two weeks, and you are the first person she told: “Don’t make it weird.”' },
    caroline:  { name: 'Caroline Whitlock', role: 'Freshman · Read Center · Kappa Rho pledge',
                 bio: 'Caroline Eleanor, from Lake Forest, Illinois. Pearls, a camel coat, five newspapers, and the right word for everyone in the room. Reid Halloran’s girlfriend; Reid calls her “Care.” Writes briefs for the Indiana Daily Student, no byline, and runs a Corrections Desk of one. On Bid Day she ran down the middle of Jordan Avenue into Reid’s arms. Wears a gold lamb the size of a thumbnail, her mother’s pin: “I am wearing livestock, Kincaid.” Calls at an hour she sets, and once, at 12:31, rang twice: “The desk does not ring twice. It has rung twice.” Was handed a cup with a K on it at a function and drank from it, “the faster correction,” and left at five to twelve, on time. Approves of a girl who said “Scoreboard”: “Enter the score in full and the walk as a courtesy.” Was examined on page nineteen, forty years of presidents, and missed one year twice: thirty-eight for forty. 1984 is Meredith Aldrich, forty-one to forty, “and the one was a proxy.” Sunday the staircase: every face, by year, “by the pearls.” Sends the Ambassador’s regrets to Mr. Zhou’s exchange, in advance, and would like the minutes. In public: “Kincaid.”' },
    hannah:    { name: 'Hannah Reyes', role: 'Freshman · Forest Quad, B 714 · home in Carmel',
                 bio: 'From Carmel. Wes’s girlfriend from sophomore fall until a dock in July. Nursing; runs the Monon with a Garmin lit green on her wrist; takes a pulse without asking. “I’m not scared of bad. I’m scared of *fine.*” Her rule, said first: “Carmel only. And only when it’s nobody’s turn.” Wants a number every morning, any number but six. You sent her seven (“seven. living dangerously.”) and 22, and she took your pulse off two digits: “22. you sound different. it\'s a number, i know. still.” You owe her a thing to tell, Saturday: “i run at 9. come after, i\'ll be gross and honest.” EMT class with a dummy named Dwayne, who has no opinions.' },
    dani:      { name: 'Dani Castellano', role: 'Freshman · Briscoe 5 · Center Desk · home in Merrillville',
                 bio: 'From Merrillville, up in the Region. Ended it on the loading dock in December, kindly, and then told you. Back on the desk: “Hi, Carmel.” Pink slips with a joke on them (“soft — I did not squeeze it — (I squeezed it)”). Works Tuesdays, four to eight, and picked up the holiday Monday at time and a half: “For time and a half I’d cover the Pope.” Has mock trial in February, and her coach moved her from crossing the bank guy to playing him: “Castellano, you know where he breaks. So you’re him.” You stood on the lobby side as opposing counsel and asked Mr. Pike whether he was there or was told. “*That’s* the one they’ll ask.” Got the A-D-Tau exchange from you as a function, seven straight at cups, and laughed the loud one: “It’s a *cup,* Carmel.” She did not ask who. “Somebody’s havin’ a good semester,” she said, to Mr. Pike.' },
    sully:     { name: 'Brendan “Sully” Sullivan', role: 'Phi Lambda Nu · Briscoe 4',
                 bio: 'From Beverly, on Chicago’s South Side. Red buzzcut, Sox hat, four sisters, and a race call for everything. Dry since the twenty-eighth of December. Texts you a number every morning at 5:15, lower case, with a period, and you send the same one back; on the nineteenth he could not help himself: “saturday, carmel.” Came out of a candlelit house that Saturday gray with tiredness, with a pin on his pocket. “I can’t tell you anything, Carmel. I can tell you I didn’t fall over.” You put out a hand. He held it. “Nineteen.” He did not say it as a number.' },
    teo:       { name: 'Teo Villarreal', role: 'Freshman · Briscoe 4 · Phi Lambda Nu',
                 bio: 'From East Chicago. Calm, quiet, and always standing somewhere with a sightline to the door. Runs the Lambda Nu kitchen off a can ledger, and logged his own pin the night he got it: *Pin, 1 — HELD 1/16.* He left no column for RETURNED. Wes is his emergency contact. Poured the cups at the exchange, walked tables backward up a basement stair, and shook your hand afterward like a contract, twice. Ruled a playoff bracket on the lounge whiteboard in green: “I know when the Jets are. I left them a line.”' },
    isaiah:    { name: 'Isaiah Booker', role: 'Freshman · Briscoe 4 · Roommate',
                 bio: 'Wes’s roommate, from Indianapolis; a walk-on, number 00. Shoots at the SRSC at 5:15 every morning by a doctor’s restriction and writes his pulse on the tape on his water bottle. You rebound. “Don’t narrate it. Rebound.” Sat on the bench through Minnesota in overtime and could hear a girl in the student section coaching: “She was right about the charge.” Has seen you come in at dawn. “I saw you. I saw *her.* We’ll discuss it.” Not yet.' },
    lincoln:   { name: 'Lincoln Zhou', role: 'Freshman · Briscoe 4 · from Wenzhou',
                 bio: 'Arrived with a contraband rice cooker and a notebook labeled AMERICAN ROOMMATE QUESTIONS; now has two cookers, both on, for redundancy. Chaperone of record at Wells, in a necktie: “I am the quorum.” Wrote the Haiti number large on the lounge whiteboard and made your stroke himself. Spent the holiday weekend on a question, *What is an exchange*, and typed a motion: “a regulated encounter between two residential bodies of comparable standing, with snacks.” The budget is in rice. You seconded it. “The motion carries. I am the quorum.” It goes before the floor on the twenty-eighth.' },
    tack:      { name: 'Lyle Tackett', role: 'Phi Lambda Nu · Senior',
                 bio: 'Twenty-four, Army, with eastern Kentucky in his voice. Has a daughter, Kaylee, four, in Clarksville. Calls Wes “Catcher.” Lives in the bunker, by its own door. Came up the walk at dusk in a dark suit with the UK cap in his hand for once. “Saw you lose last night. Saw your face while you done it. That one walks toward, too.” “She won.” “That’s what I said.” Finished Colin’s sentence for him from inside the hall: “Bunker’s got a door of its own. Kickoff’s quarter past eight.”' },
    colin:     { name: 'Colin Ambrose', role: 'Phi Lambda Nu · Senior',
                 bio: 'Tweed over a T-shirt; refers to himself as the chair. Since December has stopped keeping things in rooms. Heard Brick out on the porch, and heard your part too: “Then it’s ours to say. Not his.” On the night the windows went to candles, from the top step in the one good suit: “Walk’s good. Thank you. That’s all we need from you today, and I dislike the sentence.” Started a sentence afterward with no good end for it: “There’s a dinner. It’s a great deal of sitting. Kincaid—”' },
    reid:      { name: 'Reid Halloran', role: 'Zeta Chi · home in Winnetka',
                 bio: 'Works a party clockwise and remembers everybody’s name. Caroline’s boyfriend; calls her “Care.” Has known her since they were five. “She’s going to run that house by junior year, and I’m going to be the guy holding the coat.” Kept your name on the Zeta door till close the night of the exchange, and texted in the morning: “heard you got smoked by a freshman lol.” “door had your name till close big man. rain check.” You told him seven-nothing, she was nice about it. “they’re never nice about it. that’s why they’re a blast.” His number is still not saved in your phone.' },
    teddy:     { name: 'Teddy Kincaid', role: 'Brother · 11 · Carmel',
                 bio: 'Youngest Kincaid. Knows every IU roster back to 1976 and writes the important things on his forearm. Holds the Sunday call by right and by treaty. Was allowed up for the Colts, twenty to three, and reported that Dad said “Hm” four times; you told him four was a record, and he ran it across the den: “He said ‘Hm.’ That’s FIVE.” His line, “two minutes *is* a lot,” turned an overtime at Assembly Hall.' },
    ruthann:   { name: 'Ruth Ann Yoder', role: 'Freshman · Read Center · Caroline’s roommate',
                 bio: 'From LaGrange County. Nursing. Cannot tell a lie and can tell when she hears one. Writes in blue ink, on one side. Would not put a number in a letter, because a number in a letter can be shown to people. Said it to you on Tenth Street instead: “It was nine in September. It is four.” Met you on Tenth Street at five to seven on a holiday, coming from the wrong direction, and chose not to ask. “You are smiling at a parking meter.” You said you lost a game on Friday. “That is not a reason I have heard before. I will keep it.”' },
    ellen:     { name: 'Ellen Kincaid', role: 'Mother · Carmel',
                 bio: 'Runs move-in day off a clipboard and teaches *Hamlet.* Writes the house on the hall whiteboard in green, “the law.” Read four sentences with her grading pen capped and moved one comma: “With the comma there, she’s extra information. She isn’t extra.” Packed a ham for four. Heard about the shovel, and mailed brown leather gloves, lined, that fit a hand she had not measured: *For the walk. — M.*' },

    // ---- phone thread / from ids used in S3E03 that are not cast ids (or not castIntro'd) ----
    'CORRECTIONS DESK':        { name: 'CORRECTIONS DESK' },
    'KELSEY (SCOREBOARD)':     { name: 'KELSEY (SCOREBOARD)' },
    'SULLY':                   { name: 'SULLY' },
    'IMMY (FOOTNOTES)':        { name: 'IMMY (FOOTNOTES)' },
    'Home':                    { name: 'Home' },

    // ---- carried from S3E02 and earlier, repeated so old threads keep their names when earlier episodes are not loaded ----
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
  order: ['cold_open','seminar_makeup','teter_clipboard','read_steps','dani_tuesday2','tuesday_stair','collins_last','immy_call',
          'wednesday_early','wildermuth_first','teter_third','dawn_decision','dock_minute','front_door','wells_two',
          'statement_call','cut_stairlight','sly_dog','cut_tray','floor_telethon','name_call','forest_lobby','bunker_jets',
          'sunday_staircase','tag_slip']
});
