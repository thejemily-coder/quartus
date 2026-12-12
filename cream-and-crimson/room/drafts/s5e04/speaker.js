// S5E04 speaker — "More Ice" — TIER-1 (Wes/Caroline; the Kincaid table; Reid by phone). Sun Jul 4, 2010, 12:30–3:00 PM EDT.
// The yard, Jim's grill, the long table under the maple; then the sink. Caroline EXTERIOR ONLY. Ellen EXTERIOR ONLY.
// Reid on SPEAKER (Teddy presses the key) from the Taste's last day: charming, innocent, radar HELD at 8. He reads the FIXED
// sentence from line_cooks, to the comma, as a hipster joke, not knowing whose. SEAM: the sentence must match line_cooks exactly:
//   "A man who has fed four hundred strangers before noon does not ask what they thought of it. He asks if there is more ice."
// It is read TWICE in the episode (line_cooks, here) and never a third time: here it appears ONCE in full (Reid) + his own echo
// of the last five words (per the sheet). Nobody guesses. Wes does not defend it at the table. Nora looks at his hand, not his face.
// c2 VARIANT (s5Wallpaper hamilton | hole | porch | default): one sentence, the phone in the drawer (out of Caroline's sight).
// c10 VARIANT (s5e4Teddy): how Teddy refers to her on the call (one if-block).
// Needle-drops: Springsteen catalog, UNNAMED track (the garage radio); Mellencamp, "Small Town" (named once).
// NEVER: anyone guessing; her interior; the paper's name in Reid's mouth; "holding it wrong"; "Listen to him, Care."; "a couple of
//   girls"; Sean; Hannah's name; a touch (touches stay 27). Flags: s5SpeakerCall. No stat fx. Her "Wes": 0.
PART('speaker', {
  title: "More Ice",
  location: "Carmel · the Kincaids’ back yard",
  time: 'Sun Jul 4, 2010 · 12:30 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "His father lit the grill at noon exactly, as he did everything on a schedule nobody had ever seen written down. The radio was in the open garage door, on the workbench, between two birdhouses. It was tuned to a station that on a holiday morning played one man from New Jersey and nobody else, song after song, with a saxophone in most of them. His father did not hum. He turned things with the long tongs at intervals of his own." },
    { t: 'p', text: "The yard smelled of hickory and cut grass. Somebody on the next street had been setting off firecrackers since ten, one at a time, like a man testing a pen. Connor had carried the picnic table out from the fence and put two card tables on the end of it, and his mother had laid a bedsheet down the whole length, with a brick on each corner." },
    { t: 'p', text: "Caroline had been given a job. It was the potato salad. She came down the back steps with the bowl in both arms, in a white shirt with the sleeves turned back twice, no cardigan; she had given it up at about eleven, and said nothing about that either. She set the bowl on the sheet and squared it. His mother, behind her with the deviled eggs, said, “Anywhere’s fine, honey,” and Caroline moved it an inch back the other way, to show that she had heard." },
    { t: 'p', text: "“Wesley,” said his father." },
    { t: 'p', text: "He went over. His father held out the tongs, handle first." },
    { t: 'p', text: "“I’m getting the platter. Don’t turn anything. Don’t press on anything. Stand here.”" },
    { t: 'p', text: "He stood there. He had the tongs for a minute and a half, by the Hamilton, over eight pork chops and a row of bratwurst that he was not to touch. It was the second time in the history of the house that anybody but his father had held them. Connor, from a lawn chair, said that he had been twenty-one, and that it had been thirty seconds, and that there had been supervision. Teddy wrote something on his wrist. Caroline watched the whole of it from the end of the table with her hands folded, as she might have watched a man sworn in." },
    { t: 'p', text: "His father came back with the platter and took the tongs out of his hand without a word, and turned one chop a quarter turn, to put things right." },
    { t: 'p', text: "They sat down at one. There were the chops and the brats and corn again, and the potato salad, and the eggs, and a bowl of the Hendersons’ tomatoes. On the kitchen windowsill, over the sink, two sugar cream pies were cooling side by side with a dish towel under them. One was for the table. The other was spoken for." },
    // c2 VARIANT (s5Wallpaper): one sentence. The phone is in the drawer; Caroline does not see it.
    { t: 'if', cond: "f.s5Wallpaper === 'hamilton'", then: [
      { t: 'p', text: "His telephone was in the kitchen drawer, under the dish towels, where he had put it yesterday at noon. It had a watch on a windowsill on the front of it, and it had not been looked at in twenty-five hours. He had not missed it. He noticed that he had not." }
    ], else: [
      { t: 'if', cond: "f.s5Wallpaper === 'hole'", then: [
        { t: 'p', text: "His telephone was in the kitchen drawer, under the dish towels, where he had put it yesterday at noon. It had a hole in Noblesville at sunrise on the front of it, and it had not been looked at in twenty-five hours. He had not missed it. He noticed that he had not." }
      ], else: [
        { t: 'if', cond: "f.s5Wallpaper === 'porch'", then: [
          { t: 'p', text: "His telephone was in the kitchen drawer, under the dish towels, where he had put it yesterday at noon. It had an empty porch on the front of it, off a letter, and it had not been looked at in twenty-five hours. He had not missed it. He noticed that he had not." }
        ], else: [
          { t: 'p', text: "His telephone was in the kitchen drawer, under the dish towels, where he had put it yesterday at noon. It had the picture on the front that it had come with, and it had not been looked at in twenty-five hours. He had not missed it. He noticed that he had not." }
        ] }
      ] }
    ] },
    { t: 'p', text: "Hers was on the table. It lay beside her plate, face up, squared to her knife, the black BlackBerry with the worn keys. She had put it there on purpose when she sat down. She was a guest, and a guest who kept a telephone in her lap was hiding something, and one who left it upstairs was making a point." },
    { t: 'p', text: "It rang as his mother was handing her the corn." },
    { t: 'p', text: "It did not play anything. It rang, like a telephone, and walked a half inch across the bedsheet. The little screen said ***REID.*** Caroline had the platter in both hands, with nine ears on it." },
    { t: 'p', text: "“I beg your pardon. I shall take that indoors.” She looked for somewhere to put the corn." },
    { t: 'p', text: "“I’ve got it,” said Teddy, who was next to her and was a helpful boy. He leaned over. He had studied telephones all spring, for a brief. He pressed the green key, and then, with his thumb, the one with the small horn on it." },
    { t: 'p', text: "A crowd came out of the BlackBerry and lay down across the table: ten thousand people, a bass drum somewhere, a man selling something through a bullhorn." },
    { t: 'p', text: "“Care! Happy Fourth! Can you hear me? I’m at the thing. I’m at a picnic table with four guys and about forty tickets and I have eaten a turkey leg the size of—hang on. Am I on speaker? Why is there a *bird?*”" },
    { t: 'p', text: "Caroline set the corn down. She did it without hurry. “You are on speaker, Reid. You are on a table in Carmel, Indiana, with seven people at it. The bird is theirs.”" },
    { t: 'p', text: "“No! Is that the Kincaids? Is that the whole—Dr. Kincaid! Mrs. Kincaid! *Brother K!*”" },
    { t: 'p', text: "“Hey, Reid,” Wes said." },
    { t: 'p', text: "“Look at this. I call my girlfriend and I get a whole family. This is the best phone call I’ve had all week.” He was shouting a little over his own crowd, and entirely happy; you could hear the sunburn. “Mrs. Kincaid. Ma’am. I owe you a thank-you and an apology. The apology is I had your son up here in June and fed him nothing but small plates. The thank-you is you’ve got Care for the Fourth, and she’s going to come home having eaten actual food at an actual table. And I hear there’s a pie with my name on it, and I want you to know I intend to deserve it.”" },
    { t: 'p', text: "His mother had her chin on her hand. She was looking at the telephone as she looked at a boy who had turned in a good paper a day late." },
    { t: 'p', text: "“There are two on the sill, Reid,” she said. “One of them is yours. Whether it gets as far as Illinois is between you and the driver.”" },
    { t: 'p', text: "“It’ll get there! Care’s never eaten anything in a car in her life!”" },
    { t: 'p', text: "“That is accurate,” said Caroline, to the table." },
    { t: 'p', text: "Teddy had stood up. He had his hands flat on the bedsheet, either side of the BlackBerry, and he addressed it from about eight inches." },
    { t: 'p', text: "“Mr. Halloran. This is Theodore Kincaid. I’m the brother. You’re my Exhibit A.”" },
    { t: 'p', text: "“I’m your *what?*”" },
    { t: 'p', text: "“You got the new phone on the twenty-fourth of June. That’s my birthday. I turned twelve. I entered you as precedent and I lost, and then yesterday I was told you’re not on point.”" },
    { t: 'p', text: "“Who told you that?”" },
    { t: 'if', cond: "f.s5e4Teddy === 'audit'", then: [
      { t: 'p', text: "“The audit lady.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Teddy === 'name'", then: [
        { t: 'p', text: "“Caroline.”" }
      ], else: [
        { t: 'p', text: "“The witness.”" }
      ] }
    ] },
    { t: 'p', text: "“I was asked,” said Caroline." },
    { t: 'p', text: "There was a roar out of Chicago that turned two heads at the Hendersons’. “She cross-examined him! Care, he’s *twelve!* Oh, that’s—no. No. Teddy. Buddy. You’re on point. You’re so on point. Doc! Dr. Kincaid! Get the kid a phone, Doc!”" },
    { t: 'p', text: "Everybody looked at the head of the table. His father had a bratwurst on his fork. He considered the BlackBerry for about the time he would have given an X-ray that was somebody else’s patient." },
    { t: 'p', text: "“Hm,” said his father." },
    { t: 'p', text: "Teddy sat down and entered it. He entered it under a new heading, because it had been said to Illinois." },
    { t: 'p', text: "“That’s a maybe!” Reid said. “I know a maybe. Okay—wait. Wait, don’t hang up, I’ve got to do this for somebody who went to college. Somebody left one of those free papers on our table. You know the ones, Care, they’re in the doorways, they’re all futons and bands. And I’ve been reading it to the guys. Listen to this. Some hipster. Listen.”" },
    { t: 'p', text: "Paper rattled, two hundred miles off. Wes had the serving spoon for the potato salad in his hand. He had just taken it up." },
    { t: 'p', text: "Reid put on a voice. It was a slow one, and through the nose, with a pause after every third word; it was the voice of a man in a scarf." },
    { t: 'p', text: "“‘*A man who has fed four hundred strangers before noon does not ask what they thought of it. He asks if there is more ice.*’”" },
    { t: 'p', text: "He broke up before he was all the way out of it. Behind him four other men were laughing already; they had heard it before. “*If there is more ice.* Who talks like that! Who’s standing there writing that down! It’s a guy with a *funnel cake!*”" },
    { t: 'p', text: "Teddy laughed, because a grown man was laughing. Connor smiled at his plate. His mother smiled too, politely, the way she did at a joke told in another room." },
    { t: 'p', text: "Wes put the spoon down. He put it down on the bedsheet, beside the bowl, very quietly, so that it should not ring on anything. He did not look across the table. He looked at the spoon. He had read that sentence out loud himself, on Thursday night, sixty feet from here, into a telephone. He knew where the breath went in it. Reid had put it somewhere else." },
    { t: 'p', text: "It was a good sentence. It was the best one in the piece, and he had thought so at lunch on Thursday with a sandwich in his other hand. He could have told the table as much in six words. They would have been the most expensive six words he ever said, and none of the cost would have been his." },
    { t: 'p', text: "Then he looked. He could not have said how long it had been. Two seconds. She was sitting exactly as she had been, straight, with her wrists on the edge of the table. Her face was pleasant. It was turned to the BlackBerry, a little down, attentive, as a girl listens to her boyfriend tell a story at a party. There was nothing in it. He had not known that she could make it that empty, and he looked away again before anybody else had a reason to look where he was looking." },
    { t: 'p', text: "Nora was looking at his hand. She was not looking at his face, or at Caroline’s. She was looking at his right hand, flat on the sheet next to a spoon he had picked up and put down, and she looked at it for about as long as it takes to set an exposure." },
    { t: 'p', text: "“It sounds,” said Caroline pleasantly, “as if somebody had been standing in a kitchen.”" },
    { t: 'p', text: "“It sounds like somebody’s been standing in a coffee shop, Care. For a year.” But he was still laughing, and it had gone warm. “No, I kind of love it. I’m keeping it. I’m going to say it to the caterer at my dad’s thing. *Is there more ice.*”" },
    { t: 'p', text: "“Wesley,” said his mother. She was holding the platter across the table at him, at arm’s length, and looking at nothing but the platter. “Corn.”" },
    { t: 'p', text: "He took it. He passed it. He picked up the spoon." },
    { t: 'p', text: "“I’ve got to go, they’re doing a thing with a fire truck. Kincaids! You’re good people! Brother K, eat something for me. And Care—” The crowd came up behind him like surf. “Bring me a pie, Care.”" },
    { t: 'p', text: "The table laughed; even his father’s mouth moved." },
    { t: 'p', text: "“It is under guard,” said Caroline, and pressed the red key with one finger, and laid the telephone face down beside her knife. Then she turned to his mother and asked whether the potato salad had wanted more salt, because she had been afraid to add any." },
    { t: 'p', text: "“It wanted exactly what you gave it,” his mother said, and passed her the eggs." },
    { t: 'set', fx: { flag: { s5SpeakerCall: true } } },
    { t: 'card', kind: 'time', text: "2:40 PM" },
    { t: 'p', text: "She washed. He dried. It had been arranged by nobody; she had carried a stack to the sink and turned the tap on, and he had found the towel. The window over the sink was open. The second pie was six inches from her left elbow. Out in the yard his father was scraping the grill, and the radio in the garage door had got round to Indiana at last: Mellencamp, “Small Town.” Teddy and Connor were arguing about a wiffle ball. His mother was in a lawn chair with her eyes shut." },
    { t: 'p', text: "They had their backs to the room. There was nobody in the room." },
    { t: 'p', text: "She handed him a plate. She did not look at him. She looked at the pie." },
    { t: 'p', text: "“He liked the ice,” said Caroline, very low." },
    { t: 'p', text: "“It’s a good sentence.”" },
    { t: 'p', text: "“It was.” She rinsed a glass, and held it to the light, and rinsed it again. Her hands were quite steady, and red to the wrist from the water. “He has made a present of it to a caterer. I shall have to write another.”" },
    { t: 'p', text: "“You will.”" },
    { t: 'p', text: "“Yes.” She gave him the glass. Their fingers did not touch on it; she saw to that, and he saw her see to it. “That was not a note, Kincaid. You have had yours for this week. Dry.”" },
    { t: 'p', text: "He dried. Outside, the song ended and another one began, and she stood beside him with her sleeves turned back, washing his family’s forks one at a time." }
  ],
  next: 'two_on_the_roof'
});
