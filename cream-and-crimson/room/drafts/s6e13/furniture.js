// S6E13 furniture — "Furniture" — TIER-1 (Group A). sc 7, target ~1,700 on any path.
// TUE Nov 9, 2010. 4:40 PM (one beat: Seventh Street, the phone); 8:35-11:35 PM (Ernie Pyle Hall, the IDS newsroom, the back table).
// NICOLE TEXTS BACK (DECISIONS; her first words since October; three texts, lowercase, EXACT). m8 s6e13m8_nicole (yes | both) -> s6e13Nicole.
// THREADS: Caroline's IDS work (the BFC follow-up), the Fifth Paper (the pages leave the stapler), political banter (the temperature / the
//   thermometer; "more than sixty seats" is the only House fact). Caroline EXTERIOR ONLY, NO CONTRACTIONS, "Kincaid" in the newsroom.
// No touch in the newsroom. Wes does NOT tell Caroline about Nicole's text tonight. Pohl, Tobin and Lincoln learn nothing.
// GEOGRAPHY: as S6E10 `weather` and S6E11 `uncalled`, the bound volumes are in the back hall behind the newsroom; no floor is named here.
// Effects: s6NicoleAsks, s6FifthMoved, s6BfcFollowUp.
PART('furniture', {
  title: "Furniture",
  location: "Seventh Street · Ernie Pyle Hall, the IDS newsroom",
  time: 'Tue Nov 9, 2010 · 4:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on Seventh Street at twenty to five, walking back from Ballantine with the light going, when the phone went three times in his jacket. He took it out. It was a number that he had written to once, in October, and that had never written back." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Nicole / Collins', items: [
      { from: 'nicole', text: "hi. its nicole. from collins.", time: 'Tue 4:40 PM' },
      { from: 'nicole', text: "i didnt answer you in october. i think i want the conversation now. maybe not the apology. coffee?", time: 'Tue 4:40 PM' },
      { from: 'nicole', text: "also i didnt start it. my roommate did. i heard like a whole backstory after. i didnt know there was one.", time: 'Tue 4:41 PM' }
    ] },
    { t: 'set', fx: { flag: { s6NicoleAsks: true } } },
    { t: 'p', text: "He stopped on the sidewalk. A girl on a bicycle went around him and said something about it." },
    { t: 'p', text: "He read the three of them again. She had told him who she was and where she was from, as if he might have lost track. He had done that to her. She was owed the conversation. He was owed nothing from it, and he found that he did not want anything from it except to have it." },
    { t: 'choice', id: 's6e13m8_nicole', style: 'phone', app: 'sms', thread: 'Nicole / Collins', time: 'Tue 4:43 PM', prompt: "Three texts, lowercase, four weeks late and exactly on time. She wants the conversation. Maybe not the apology.", options: [
      { tag: 'Plain', text: "*yes. thursday. you pick the place.*", sms: "yes. thursday. you pick the place.",
        fx: { flag: { s6e13Nicole: 'yes' }, log: "Tue Nov 9. Nicole texted, her first words since October. She wants the conversation. I said yes, Thursday, and that she should pick the place." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Nicole / Collins', items: [
            { from: 'wes', text: "yes. thursday. you pick the place.", time: 'Tue 4:43 PM' }
          ] },
          { t: 'p', text: "He left it at that. It was her conversation. She could have it in whatever room she liked." }
        ] },
      { tag: 'Both', text: "*yes. you get both. thursday?*", sms: "yes. you get both. thursday?",
        fx: { flag: { s6e13Nicole: 'both' }, log: "Tue Nov 9. Nicole texted, her first words since October. She wants the conversation, maybe not the apology. I told her she gets both, and asked about Thursday." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Nicole / Collins', items: [
            { from: 'wes', text: "yes. you get both. thursday?", time: 'Tue 4:43 PM' }
          ] },
          { t: 'p', text: "She could decline the apology when she had heard it. He was not going to let her decline it in advance. It was the one part of this that was his to bring." }
        ] }
    ] },
    { t: 'p', text: "Her answer came before he had reached the corner." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Nicole / Collins', items: [
      { from: 'nicole', text: "thursday. 330. theres a place downstairs on kirkwood. not the starbucks.", time: 'Tue 4:45 PM' }
    ] },
    { t: 'p', text: "He laughed, by himself, on Seventh Street. He did not tell her why that was funny. He put the phone away and walked the rest of the way with his hands in his pockets." },
    { t: 'card', kind: 'time', text: "8:35 PM · Ernie Pyle Hall" },
    { t: 'p', text: "The newsroom on an ordinary Tuesday was half the size of the one that he had sat in a week ago. There was no television on the file cabinet. There were no pizza boxes. Eleven people worked at screens, and the scanner muttered, and somebody at the sports desk was eating cereal out of a mug." },
    { t: 'p', text: "Gretchen Pohl was at the slot with a pencil behind each ear. She did not look up at the door." },
    { t: 'p', text: "“Furniture,” Pohl said. “Two pieces. Whitlock vouched.”" },
    { t: 'p', text: "Lincoln was already at the back table, with the laptop open and the green thermos at his elbow. He had brought a second cup for the thermos, which was as close as Lincoln came to pulling out a chair. Wes sat down. He put the legal pad in front of him and squared it. It was the same arrangement as election night: a laptop, a legal pad, and silence." },
    { t: 'p', text: "Caroline was on the local desk. She had on a dark red cardigan, buttoned, with the sleeves pushed to the elbow, and there was a pencil through her hair. She had a telephone against her shoulder and was saying “And when you say ‘under review,’ whose desk is it on?” to someone who did not appear to enjoy the question. Her chair turned two inches toward the door when he came in. It turned back." },
    { t: 'p', text: "It was the Faculty Council again. Lincoln told him so, low, without looking up from a cell." },
    { t: 'p', text: "“The follow-up. The council voted a calendar in October, and since then nobody will say which fall it begins in. She has been on the telephone to the registrar since two.” He entered a figure. “The registrar will not give her a date. She has put it in the lede that he will not. I have read the lede. It is a very polite sentence, and I should not care to be the registrar.”" },
    { t: 'p', text: "Tobin went by with a proof, and Wes read the top of it upside down. It said what the vote changed, and what it did not, and when. It said that a full week off at Thanksgiving had been promised to a student body that did not yet know which student body would get it." },
    { t: 'p', text: "She did not come to the back table. She had told him to be furniture, and she treated him as she treated the file cabinet." },
    { t: 'p', text: "She looked at the table twice in the first hour. He was not watching for it. He was aware of her desk as a man is aware of a stove that is on. The first time was at nine, over the top of her monitor, for about as long as it took to read a name. The second time was at twenty past. She had a proof in her hand and a pen in the other, and she was smiling at the proof." },
    { t: 'p', text: "Proofs did not do that to her. Tobin, who sat across from her, saw it. He looked at the proof. Then he turned all the way around in his chair to see what was behind him, and found a wall calendar, and turned back, troubled." },
    { t: 'p', text: "Wes looked at the legal pad." },
    { t: 'p', text: "The stapler was at the end of the back table, where it had been a week ago. There were two pages under it, folded in thirds. Nobody had touched them. A newsroom would use a man’s chair and eat his lunch, and it would not move a piece of copy that somebody had put down on purpose." },
    { t: 'p', text: "He slid them out and unfolded them. It was his own hand, from election night. He read the first line, about a district that had fired a man it had hired five times. It was still a good line. He had been ready for it to have gone bad, like a carton left out, and it had not." },
    { t: 'p', text: "He did not put them back under the stapler. He folded them again along the same creases and put them in his notebook, between the cover and the first page. Last night on a sidewalk he had said *spring* to three men and a folding chair. He had wanted to see whether he meant it." },
    { t: 'set', fx: { flag: { s6FifthMoved: true } } },
    { t: 'p', text: "Lincoln’s eyes went to the stapler, and to the notebook, and back to the screen. He made no remark. He moved the stapler two inches to the left, to where a stapler ought to be." },
    { t: 'p', text: "At ten o’clock by the clock over the slot, Wes pushed his cuff back and wound the Hamilton. He gave it twenty turns. It was a small sound, and the room was full of keys." },
    { t: 'p', text: "Across the room she looked up at the first click. She looked down again before the second." },
    { t: 'card', kind: 'time', text: "10:10 PM" },
    { t: 'p', text: "Pohl gave her ten minutes off the desk while the follow-up was on the copy desk. She spent them standing at the end of the back table with a paper cup of tea, as an editor might stand near furniture while she rested her eyes. She did not sit. She was four feet from him, and the stapler was between them." },
    { t: 'p', text: "“Mr. Zhou,” Caroline said. “You have been composing something for forty minutes. I can hear it from the desk.”" },
    { t: 'p', text: "“I have.” Lincoln turned the laptop a few degrees toward her, to be courteous. He did not expect her to read it. “The new House. More than sixty seats. And there is a faction in it that is not a party. It is a temperature. One does not seat a temperature.”" },
    { t: 'p', text: "“One does, in January, Mr. Zhou. And then one finds out who is holding the thermometer.”" },
    { t: 'p', text: "“The Speaker-presumptive.”" },
    { t: 'p', text: "“The Speaker-presumptive is holding a great many things.” She blew across the tea. “I should not like to be his hands.”" },
    { t: 'p', text: "“He’s right, though,” Wes said. It was not a sentence that he said often about Lincoln, and Lincoln’s head came up. “You can count a party. You can call it into a room and tell it how it’s voting. You can’t whip a fever.”" },
    { t: 'p', text: "She looked at him. It was the first time that she had looked straight at him since he had come through the door, and it was the public look, with one eyebrow in it. There was something behind the eyebrow that was not public. It was gone before Lincoln could have seen it." },
    { t: 'p', text: "“Kincaid has contributed a verb,” Caroline said." },
    { t: 'p', text: "Lincoln wrote it down. He wrote *whip (K.)* on the legal pad, which was Wes’s, and underlined it, and turned the pad back around." },
    { t: 'p', text: "“It will be attributed,” he said." },
    { t: 'p', text: "“See that it is.” She finished the tea and looked into the cup. “Furniture does not ordinarily get a credit. I am making an exception because the furniture was correct.”" },
    { t: 'p', text: "She went back to the desk. She dropped the cup in the can by the slot as she passed it, without looking." },
    { t: 'p', text: "Lincoln left at half past ten. He screwed the cup back onto the thermos and closed the laptop and stood." },
    { t: 'p', text: "“The pledge has a list,” he said. “The list has a week on it.” He did not say which week. There was one coming that the house did not discuss with its pledges. He nodded to Pohl, who did not see it, and to Caroline, who did. The door with the wire in the glass swung shut behind him." },
    { t: 'p', text: "Then Wes was one piece of furniture at a table for four. He wrote nothing on the legal pad. He had come with a sentence ready, the one that he had fallen asleep trying to start, and he went over it. *Saturday. Was any of that the drink.* It still sounded like a man asking for a receipt. He had an hour to fix it, and he did not fix it." },
    { t: 'p', text: "Pohl put the paper to bed at 11:32. She read the follow-up through with a pencil in her hand, standing, and she did not use the pencil." },
    { t: 'p', text: "“Whitlock,” Pohl said. From Pohl that was a long speech." },
    { t: 'set', fx: { flag: { s6BfcFollowUp: true } } },
    { t: 'p', text: "The room let go. Chairs rolled back. The sports desk rinsed its mug. Caroline capped her pen. She squared her proofs against the edge of the desk, twice, and took the pencil out of her hair and set it in the cup." },
    { t: 'p', text: "“I am going to return a bound volume,” she said, to the room generally. Nobody in the room had asked. She did not have a bound volume. She went out by the back hall and did not look at the back table." },
    { t: 'p', text: "Tobin was coiling a cable. Pohl was reading something that had already been printed. Wes looked at the second hand on the Hamilton, and counted sixty, and followed." }
  ],
  next: 'say_it_again'
});
