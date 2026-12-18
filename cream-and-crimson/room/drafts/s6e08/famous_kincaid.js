// S6E08 famous_kincaid — "The Famous Kincaid" — sc 8 (Group D; target ~1,500). [S] carries the SEALED plant (sheet §14).
// Sat Oct 16, 2010, 11:05-11:45 AM. The alumni lot south of the stadium; the Zeta alumni tent.
// Sean Halloran (Reid's older brother; '05; NAME usable, ROLE SEALED): "The famous Kincaid." and a look a half second long; one ordinary question (Carmel).
// Reid: "Care's got one of her migraines. She'll be good by tonight. She always is." Sean reaching for the tongs, does not look up.
// RUNG 2: ONE interior line, no conclusion (cider forty minutes ago; the word migraine; he does not add them). Nobody links anything. No reason given.
// Texture: Whitney (one look across the bar, she ends it first); Naveen (the Fifth Paper still SUSPENDED; status per ledger; no new development).
// DEVIATIONS: Hannah's in-person cameo is CUT (REV-5: Hannah is not on the page in E8 beyond a text). The Fifth Paper is a suspended blog, not a print
//   "Homecoming number" (SERIES_CANON: SUSPENDED THROUGH FALL 2010), so Naveen has the page on his phone instead of a folded copy.
// Reid's "different PR" exchange NOT used. reid.radar untouched (Reid notices nothing). Kasia not here. Caroline not here.
// c6 s6e08c6_sean (depends | plain | bigger) -> s6SeanShake; c7 s6e08c7_absent (better | none | need) -> s6AbsentText (read by two_points, call #155).
// Story flags: s6SeanMet, s6HerAbsence. No stat.
PART('famous_kincaid', {
  title: "The Famous Kincaid",
  location: "The alumni lot · the Zeta tent",
  time: 'Sat Oct 16, 2010 · 11:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The alumni lot was the same game with money in it. The trucks were newer and somebody had hired the tents. There were real grills on wheels, and men in quarter-zips standing at them with long forks, and folding tables with tablecloths that had been ironed by someone. A radio on a cooler had two men arguing about last night’s Yankees game, on low, for a fan who wanted it known that he had other interests." },
    { t: 'p', text: "Reid found him at the edge of it. Reid found everybody. He came across two rows of cars at a jog in a crimson pullover with *ZX ALUMNI WEEKEND* across the chest, a beer in one hand and nothing at all on his mind but the day." },
    { t: 'p', text: "“Brother K! There he is. Get over here. You have to meet my brother. He’s been asking. I’ve told him everything. Not everything. The good parts.” He had Wes by the elbow already. He saw Tack and took him too, by the other one, without asking who he was, the way he would have taken a second chair to a table. “You’re with him? You’re with us. Come on. There’s brisket.”" },
    { t: 'p', text: "The Zeta tent was the biggest on the row. It had a bar under it with a man behind the bar, and a banner with the letters, and forty people in it who had all known each other for a long time. Tack came along and stopped a little behind Wes, at the edge of the shade, and stood there with his hands in his jacket the way he stood at things that were not his." },
    { t: 'p', text: "Wes had seen Sean Halloran twice. Once on a lawn, a year ago almost to the day, from forty feet off, behind a red cooler, laughing loud enough to be asked about. Once last Sunday, on Reid’s phone, in a red sweater, saying something under a banner that nobody could hear." },
    { t: 'p', text: "He was bigger than Reid in every direction. He had Reid’s face, with a few more years on it, gone heavier along the jaw, and Reid’s shoulders in a better coat. He was turning something on the grill with the air of a man who had run the grill, and the house behind it, and did not need to say so. When Reid said his name he handed the tongs to somebody without looking to see who took them, and wiped his hand on a towel, and put it out." },
    { t: 'p', text: "“Seanie. This is him. This is Kincaid.”" },
    { t: 'p', text: "The handshake had been to a lot of lunches. It was dry and exactly long enough." },
    { t: 'p', text: "“The famous Kincaid,” Sean said." },
    { t: 'choice', id: 's6e08c6_sean', style: 'dialogue', prompt: "Reid’s brother has your hand. He has heard about you, and from whom.", options: [
      { tag: 'Wry', text: "“Depends who’s telling it.”",
        fx: { flag: { s6SeanShake: 'depends' }, log: "Sat Oct 16, the alumni lot. I met Reid's brother Sean. He called me the famous Kincaid. I said it depends who's telling it." },
        blocks: [
          { t: 'p', text: "“Depends who’s telling it,” Wes said." },
          { t: 'p', text: "Sean laughed. It was the laugh from the lawn, from the chest, and it turned two heads under the tent. “Little Man’s telling it. So, big.” He let go of the hand. “Everything he tells is big. It’s his best quality.”" }
        ] },
      { tag: 'Plain', text: "“Wes. Good to meet you.”",
        fx: { flag: { s6SeanShake: 'plain' }, log: "Sat Oct 16, the alumni lot. I met Reid's brother Sean. He called me the famous Kincaid. I gave him my name." },
        blocks: [
          { t: 'p', text: "“Wes,” he said. “Good to meet you.”" },
          { t: 'p', text: "“Sean.” He said it as if it were a correction to a form, pleasantly. “He told me you didn’t talk much. He tells me that like it’s a trick you do.”" }
        ] },
      { tag: 'Deflect', text: "“Your brother tells it bigger than it was.”",
        fx: { flag: { s6SeanShake: 'bigger' }, log: "Sat Oct 16, the alumni lot. I met Reid's brother Sean. He called me the famous Kincaid. I said his brother tells it bigger than it was." },
        blocks: [
          { t: 'p', text: "“Your brother tells it bigger than it was,” Wes said." },
          { t: 'p', text: "“He tells everything bigger than it was. That’s why we let him tell it.” Sean let go of the hand. “I ran that house. He’s still telling my stories. Better than I did them.”" },
          { t: 'p', text: "“I tell them *exactly*,” Reid said, delighted." }
        ] }
    ] },
    { t: 'p', text: "Sean looked at him a half second longer than the sentence needed. It was a pleasant look. It was the look of a man reading a page that somebody else had already summarized for him, to see whether he agreed with the summary. Then it was over, and he was reaching for a cup." },
    { t: 'p', text: "“Where you from, Wes?”" },
    { t: 'p', text: "“Carmel.”" },
    { t: 'p', text: "“Carmel. I know Carmel. I’ve played Crooked Stick. Twice. It played me, both times.” He said it to the cup and to Reid at once. “Nice town. Lot of roundabouts.”" },
    { t: 'p', text: "That was all. He did not ask what year, or what major, or what Wes thought of the Zeta house being dark all fall. He asked one ordinary thing, heard the answer, and gave it a little nod, as though it had been filed where it went. Then somebody from ’04 had him by the shoulder about a tee time, and he went, and the brisket came around on a tray." },
    { t: 'p', text: "“Isn’t he the best?” Reid said. He was watching his brother go the way other people watched fireworks. “He drove down this morning. Left Chicago at five. For a football game. For *us.* Tonight there’s a dinner across town, all the alumni, they rented a room, there’s going to be speeches, it’s a whole thing.” He put a plate of brisket into Wes’s hands, and another into Tack’s. “You’d hate it. I love it. Eat that. That’s from a smoker that cost more than my first car.”" },
    { t: 'p', text: "Tack looked at the brisket. He ate a piece of it standing up, and nodded once to Reid, which from Tack was a paragraph." },
    { t: 'set', fx: { flag: { s6SeanMet: true } } },
    { t: 'p', text: "A woman in a camel vest and a great deal of crimson jewelry came in under the tent from the next one, with a plate held in front of her like a ticket. She was somebody’s wife. She looked around the tent once, all of it, the way women at these things did, and then at Reid." },
    { t: 'p', text: "“Where’s Caroline? I was promised Caroline.”" },
    { t: 'p', text: "Reid did not miss a beat. He put an arm around her and turned her toward the brisket, warm and easy, the host of everything." },
    { t: 'p', text: "“Care’s got one of her migraines. She’ll be good by tonight. She always is.”" },
    { t: 'p', text: "Behind him Sean was reaching for the tongs. He took them back from whoever had them and turned a piece of something on the grill and did not look up." },
    { t: 'p', text: "Forty minutes ago she had been standing at the end of a door on two sawhorses with a paper cup of cider, telling him that he looked dreadful. He put that next to the word *migraine*, and he did not add them." },
    { t: 'set', fx: { flag: { s6HerAbsence: true } } },
    { t: 'p', text: "His phone was in his hand. He did not remember taking it out." },
    { t: 'choice', id: 's6e08c7_absent', style: 'action', prompt: "She is not at the tent. Your phone is in your hand.", options: [
      { tag: 'Text', text: "*feel better.*",
        fx: { flag: { s6AbsentText: 'better' }, log: "Sat Oct 16, the alumni lot. Reid said she had a migraine. I texted her to feel better." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "feel better.", time: 'Sat 11:31 AM' }
          ] },
          { t: 'p', text: "Two words. It was what anybody would have sent who had been told she was ill. He put the phone back in his pocket. It did not buzz against his leg, and he did not take it out again to see whether it had." }
        ] },
      { tag: 'Leave it', text: "Put it away.",
        fx: { flag: { s6AbsentText: 'none' }, log: "Sat Oct 16, the alumni lot. Reid said she had a migraine. I put the phone away without texting her." },
        blocks: [
          { t: 'p', text: "He put it back in his pocket. He did not have anything to send that was the right size. Anything he could have typed under a Zeta tent would have been either too small to be worth her reading or too large to be safe on a screen, and he did not know which, and so he sent neither." }
        ] },
      { tag: 'Ask', text: "*need anything?*",
        fx: { flag: { s6AbsentText: 'need' }, log: "Sat Oct 16, the alumni lot. Reid said she had a migraine. I texted her to ask if she needed anything." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "need anything?", time: 'Sat 11:31 AM' }
          ] },
          { t: 'p', text: "He sent it and put the phone away. It was a question with a door in it, and she could walk through or not. The phone did not buzz. He had not expected it to." }
        ] }
    ] },
    { t: 'p', text: "Across the tent, at the end of the bar, Whitney Blanton was standing with a Zeta he did not know, in a crimson dress with a white cardigan over it and her hair done for a photograph. She saw him. She held it for one second, with nothing at all in her face, and then she looked down at her drink and turned back to the Zeta. She was the one who ended it. She always had been the one to end a look first." },
    { t: 'p', text: "Naveen came through the lot between the tents with his Flip camera up, filming a man in an inflatable costume for no publication in particular. He lowered it when he saw Wes, and held out his phone instead. On the screen, black on white, was a page Wes knew." },
    { t: 'p', text: "*SUSPENDED THROUGH FALL 2010.*" },
    { t: 'p', text: "“Homecoming,” Naveen said. “The biggest news weekend of the year. I checked it at seven and at ten. Still nothing. It’s got the most loyal readership in Bloomington and it won’t even post a weather report.” He put the phone away. “I respect it. I want that on the record. I just don’t have to like it.” He lifted the Flip again and went off after the costume." },
    { t: 'p', text: "Reid had got hold of Tack. Reid had decided, sometime in the last ten minutes, that Tack was his, and he had brought him in under the shade to the grill and was presenting him to his brother with one hand on Tack’s back, as a man presents a prize animal at a fair." },
    { t: 'p', text: "“Seanie. This is the guy. This is the guy who ran Lambda like a firebase. Army. Kentucky. You can ask anybody on the row.”" },
    { t: 'p', text: "Tack shook Sean’s hand. “It was a house,” he said." },
    { t: 'p', text: "“*See?*” Reid said, overjoyed, to the tent. “See? That’s what I’m talking about. That’s exactly what I’m talking about.”" },
    { t: 'p', text: "Sean laughed and said something about firebases that was meant kindly. Tack let it go by. He accepted a bottle of water from the man at the bar and said thank you for it, and did not drink it." },
    { t: 'card', kind: 'time', text: "11:45 AM" },
    { t: 'p', text: "The Marching Hundred came through the lot on its way in, the whole song now, all of it together, and everybody under the tents stood up for it whether they meant to or not. Reid sang the fight song into Wes’s ear with his arm around his neck, every word, and then let him go toward the gates with a shove and a “Section’s yours, Brother K. Make some noise. I’ll see you after.”" },
    { t: 'p', text: "They walked toward the stadium with the crowd. Tack walked beside him with his cap down and the unopened water in his hand. He did not say anything about the tent. He did not say anything about the brisket, or the brother, or the woman who had been promised Caroline." },
    { t: 'p', text: "He was looking at the stadium. Wes looked at it too. It was something to look at." }
  ],
  next: 'two_points'
});
