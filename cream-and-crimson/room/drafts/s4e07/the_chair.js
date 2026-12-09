// S4E07 the_chair — "Party of Five" — [ext] EXTERIOR — TIER-1 (Group C; Kelsey) — THE FULLER CUTAWAY (Q5).
// Malibu Grill, on the square (106 N. Walnut, at Kirkwood): the table in the front window. Sat Apr 10, 2010, 6:52 – 8:55 PM.
// Camera rule: EXTERIOR ONLY. What they do and say; never Kelsey's interior (no "she knew", no "it was as if"). The whole meal, in
// order. Seating (matches six_forty_eight's FIVE road): Lindsay in the window seat facing the street, Mamaw Jean beside her facing out
// ("Jean liked to see who went by"); Pam at the end; WES between Pam and Kelsey, Kelsey with her back to the glass. Pam's cards:
// PAM. JEAN. LINDSAY. KELSEY. WES. if lindsaySawTurn (two versions, one paragraph). 6:55 the text: if s4e7Text (three versions, read
// aloud once in the voice for reading to children; 'noname': Lindsay supplies the name). 7:02 *ok* (matches six_forty_eight); phone
// face down for the rest of the meal (counted once at the end). The long middle: bright; orders in the announcer voice; thanks the
// bread; the Fourwinds story (the sprinkler, Tori crying). Pam: "Well, that's a good boy, going. Somebody needed him."; the bread
// plate. Mamaw Jean: "Leave it, honey. He may come."; "The one with the newspaper." Lindsay angry (the roll, the door, the street,
// her phone twice; "He's got a reason..." / "*Linds.*"). The house sees (Bree counting four; Tori half standing; Jordyn's Razr under
// the cloth). Then not: "Should I box anything for—"; she cries in front of her mother and grandmother; Pam's hand; Mamaw's napkin;
// Lindsay behind her chair. 8:50 Pam pays; the card WES into the clutch. Last image: four chairs pushed in and one never pulled out.
// kelsey.family -3 (clamped). chairEmpty:true. NOT shown, NOT hinted: where they go; anything Lindsay says afterward.
PART('the_chair', {
  title: "Party of Five",
  location: "Malibu Grill · the courthouse square",
  time: 'Sat Apr 10, 2010 · 6:52 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The table in the front window was laid for five, on a white cloth, with the evening sun coming flat across the square and through the glass and lying on the forks." },
    { t: 'p', text: "Pam Arnett had done the cards. She had done them at the motel that afternoon, on the lid of the pie carrier, in her school-office hand: *PAM. JEAN. LINDSAY. KELSEY.* And beside her own place, on the side away from the window, *WES.*" },
    { t: 'p', text: "Mamaw Jean was by the glass, facing out, because she liked to see who went by. Lindsay had the corner seat next to her, in a yellow top, with her sunglasses pushed up in her hair. Kelsey sat with her back to the window in the sky-blue dress she had worn on Wednesday, with her hair up again and one curl already coming down at the back, and she had set her little clutch on the seat of the empty chair beside her, the way you put a coat on a seat at a game." },
    { t: 'p', text: "She was telling Mamaw about the senior who had gone into the lake off the marina at one in the morning, in her dress, on a bet, and come out holding the dress up out of the water with both arms and the bet still in her fist." },
    { t: 'p', text: "“In the *lake,*” Mamaw Jean said." },
    { t: 'p', text: "“In the *lake,* Mamaw. In April. She won *eleven dollars.*”" },
    { t: 'if', cond: "f.lindsaySawTurn", then: [
      { t: 'p', text: "Lindsay was not listening. She was looking out through the glass at the sidewalk down Kirkwood, at a place on it, about twenty yards off, where there was nobody. She picked up her water and put it down again without drinking. Mamaw said something to her and she said “Hm?” and then “Yeah,” and went on looking at the sidewalk. She said nothing to anybody about it." }
    ], else: [
      { t: 'p', text: "Lindsay was doing their father ordering at a restaurant. It was a family piece and they had all seen it. She held the menu at arm’s length without her glasses, frowned at it as at a furnace that had been installed by a man now living in Florida, set it face down, and told the water glass in a voice an octave below her own, “Steak. However it comes.” Pam said “*Lindsay,*” and laughed into her napkin, and Mamaw Jean said, “That’s him,” and Kelsey slapped the table once, flat, as if a point had been scored." }
    ] },
    { t: 'card', kind: 'time', text: "6:55 PM" },
    { t: 'p', text: "The phone was on the cloth by Kelsey’s bread plate, the blue Razr, closed. It lit through the little window on its lid and buzzed once against the tablecloth." },
    { t: 'p', text: "She picked it up and opened it with her thumb. She read it. She read it again. Then she read it out, to the table, in the voice she used for reading to children, every word clear and given its turn, as if somebody in the back might not hear." },
    { t: 'if', cond: "f.s4e7Text === 'emergency'", then: [
      { t: 'p', text: "“‘Emergency. Caroline. I’m so sorry. I’ll explain.’”" },
      { t: 'p', text: "Nobody at the table said anything for a moment. Lindsay put her fork down on the cloth, very precisely, parallel to the knife." }
    ] },
    { t: 'if', cond: "f.s4e7Text === 'caroline'", then: [
      { t: 'p', text: "“‘Something’s wrong with Caroline. I have to go get her. I’m so sorry. Start without me.’”" },
      { t: 'p', text: "She closed the phone halfway and opened it again. “He says start without him,” she said, in her own voice, to her mother, the way she would report a score from another court. Lindsay put her fork down on the cloth, very precisely, parallel to the knife." }
    ] },
    { t: 'if', cond: "f.s4e7Text === 'noname'", then: [
      { t: 'p', text: "“‘I can’t come. I’m so sorry. I’ll explain tonight.’”" },
      { t: 'p', text: "Lindsay put her fork down on the cloth, very precisely, parallel to the knife." },
      { t: 'p', text: "“It’s Caroline,” Lindsay said. Flat. Not a question." },
      { t: 'p', text: "“He didn’t *say* that.”" },
      { t: 'p', text: "“No,” said Lindsay. “He didn’t.”" }
    ] },
    { t: 'p', text: "Kelsey did not reply right away. She held it open in her lap, under the edge of the cloth, and looked at the screen, and her thumb rested on the keys without pressing them. Pam was watching her. Mamaw Jean was watching the square." },
    { t: 'p', text: "At two minutes past seven by the clock over the bar, she typed. It was two letters; anybody at the table could have counted the presses. She sent it, and closed the phone, and set it on the cloth face down beside her bread plate, and squared it to the edge of the plate with one finger." },
    { t: 'p', text: "Then she looked up, and smiled at all three of them at once, and said, “Okay! So.”" },
    { t: 'card', kind: 'time', text: "7:10 PM" },
    { t: 'if', cond: "f.s4e7Text === 'noname'", then: [
      { t: 'p', text: "“He’s with a friend,” Kelsey said. She said it to her grandmother, clearly, because Mamaw read lips and the room was loud. “Something came up. And he’s the kind of person who goes. Which is the whole reason I like him, so.” She lifted both hands an inch off the cloth and let them come down. “So.”" }
    ], else: [
      { t: 'p', text: "“He’s got a friend with an emergency,” Kelsey said. She said it to her grandmother, clearly, because Mamaw read lips and the room was loud. “A real one. And he’s the kind of person who goes. Which is the whole reason I like him, so.” She lifted both hands an inch off the cloth and let them come down. “So.”" }
    ] },
    { t: 'p', text: "“Well,” Pam said, “that’s a good boy, going. Somebody needed him.” She reached across, as she said it, and moved her own bread plate two inches toward the empty place, and then her water glass after it, so that the place beside her did not look so bare; and she straightened the card that said *WES.* against the salt shaker, which it did not need." },
    { t: 'p', text: "The server was a boy in a black apron with a pen behind his ear, and he came to take the order with his pad out and his eyes going, politely, to the clutch on the empty seat." },
    { t: 'p', text: "“Okay, *folks,*” Kelsey said, and her voice dropped half an octave and went wide and warm, the voice from the back of every bus she had ever been on, “we are *live* here at the Malibu Grill on a beautiful night on the square, and the Arnett women have *come to eat.* Leading off: my grandmother, Mamaw Jean, a veteran, will have the chicken, and she is going to want that dressing on the side, she is a *professional.*” Mamaw Jean nodded at the server as if this were correct, which it was. “My mother, Pam, nineteen years in the front office, the fish, no question, she’s been thinking about the fish since *Franklin.* Lindsay Arnett, senior, a *veteran presence,* will have—Linds?”" },
    { t: 'p', text: "“Whatever,” Lindsay said. “The steak. However it comes.”" },
    { t: 'p', text: "“The steak however it comes. And for me—” She looked at the menu. She looked at it a while. “The same as Linds. *Thank* you. Thank you so much. You’re doing great.”" },
    { t: 'p', text: "The server reached, at the end, for the menu at the fifth place, which nobody had opened, and looked at the card in front of it, and did not ask. He took the other four." },
    { t: 'p', text: "The bread came in a basket under a cloth. Kelsey lifted the cloth and looked in and said, “Oh, you *guys,*” to the bread, warmly, and passed it to her grandmother first." },
    { t: 'p', text: "Then she told them Fourwinds. She told all of it, in order, with her hands, the way she told a match. The bus. The napkins. The sunset, and a hundred and forty people turning their chairs around for it. Then the dancing, and she did the sprinkler for them, sitting down, one hand behind her head and the other arm out, ticking it round by degrees over the bread basket with a perfectly straight face, and four girls doing it back, and a boy in a bow tie, and Tori Halvorsen crying through the *fast* ones, which was a degree of difficulty. Pam laughed until she had to press her napkin under both eyes. Mamaw Jean said, “The *sprinkler,*” twice, the second time to herself." },
    { t: 'p', text: "She was good at it. She was very good at it. All through it, between the bus and the sunset, and again after the sprinkler, she turned in her chair and looked over her shoulder at the door, the way you check a clock; quickly, mid-sentence, and back. Then, somewhere in the dancing, she stopped turning round." },
    { t: 'card', kind: 'time', text: "7:40 PM" },
    { t: 'p', text: "Lindsay had a roll on her plate. She had taken it when the basket went round, and broken it in half, and since then she had been breaking the halves into quarters, and the quarters into smaller pieces, the size of a thumbnail and then of a fingernail, and had eaten none of them. She looked at the door once, when it opened for a couple with a baby carrier, and at the street once, a long look up Walnut. She took her own phone out of her bag twice, and opened it, and read nothing on it, and put it back." },
    { t: 'p', text: "Mamaw Jean, who was eighty and did not miss things across a table, put her hand flat over Lindsay’s plate of crumbs, for a second, the way you would cover a cup so nothing more fell in. Lindsay stopped. Then Mamaw took the hand away and Lindsay started again." },
    { t: 'p', text: "Mamaw turned to Kelsey. “What’s the friend’s name, honey?”" },
    { t: 'p', text: "“Caroline.”" },
    { t: 'p', text: "Mamaw Jean thought about it. “The one with the newspaper,” she said, and nodded, as if she had placed a face in a pew. She did not ask anything else." },
    { t: 'p', text: "The salads came. When the server set them down he reached in, helpfully, with his free hand, for the fifth setting, to clear it: the folded napkin and the knife and the two forks and the plate with the card on it." },
    { t: 'p', text: "Mamaw Jean put two fingers on the fork." },
    { t: 'p', text: "“Leave it, honey,” she said to him. “He may come.”" },
    { t: 'p', text: "The boy took his hand back. “Yes, ma’am.” He left it. He came by the table six or seven more times that night, and every time he went round the empty place a little wider than he needed to, the way a person steps round a wet floor." },
    { t: 'p', text: "Pam, buttering bread for her mother, said, to the bread, “He’ll have a reason.”" },
    { t: 'p', text: "“Oh, he’s got a reason,” Lindsay said. She did not raise her voice. She put another piece of roll down on the pile. “He’s always got a *reason,* Mom. He’s the most reasonable person I ever met in my *life.*”" },
    { t: 'if', cond: "f.s4e7Lindsay === 'yes'", then: [
      { t: 'p', text: "“I told Mom he was done,” Lindsay said, to the roll. “I *told* her.”" }
    ] },
    { t: 'if', cond: "f.s4e7Lindsay === 'trying'", then: [
      { t: 'p', text: "“He said he was *trying,*” Lindsay said, to the roll. “I thought that was the honest one.”" }
    ] },
    { t: 'if', cond: "f.s4e7Lindsay === 'askher'", then: [
      { t: 'p', text: "“He told me to ask you,” Lindsay said, to the roll. “I should’ve asked *him.*”" }
    ] },
    { t: 'p', text: "“*Linds,*” Kelsey said." },
    { t: 'p', text: "Lindsay stopped. She put both hands in her lap. She looked out of the window at the square, where the light had gone gold and low on the courthouse." },
    { t: 'card', kind: 'time', text: "8:05 PM" },
    { t: 'p', text: "The house had the back room. Its double doors stood open, and the nearest of the Tau tables was just inside them, with a view straight down the length of the restaurant to the front window." },
    { t: 'p', text: "Bree Novak sat at it beside her mother. She was looking at the window table, and her eyes went round it once, slowly, one, two, three, four, the way she counted a rotation; and stopped; and went round again, and got four again. Down the table Tori Halvorsen half stood, with her napkin in her hand, and looked at Bree, and Bree gave her head a very small shake, and Tori sat back down. And at the end, Jordyn, a pledge, had her Razr open on her knee under the tablecloth, and her thumb was going." },
    { t: 'p', text: "The entrées came. Kelsey ate hers. She ate all of it, steadily, and said it was good, and said it was a nine, the steak was a *nine,* Linds, and Lindsay said it was fine. Mamaw Jean watched the square." },
    { t: 'card', kind: 'time', text: "8:35 PM" },
    { t: 'p', text: "The server cleared. He took Mamaw Jean’s plate, and Pam’s, and Lindsay’s, with the steak half eaten on it, and Kelsey’s, clean. He took the bread plates. Last of all he reached round, wide, for the plate at the fifth place, the clean one, that nobody had touched, and lifted it, and the card that said *WES.* stayed standing on the cloth where it had been leaning." },
    { t: 'p', text: "He meant well. He was nineteen or so. He held the clean plate and looked at the four of them and then at the card, and said, kindly, “Should I box anything for—”" },
    { t: 'p', text: "“No, *thank* you,” Kelsey said to him, bright, at once, with her whole smile. “You’ve been *great.*”" },
    { t: 'p', text: "And then her face went." },
    { t: 'p', text: "It went all at once and from the middle, the way a sheet goes off a line. She did not put her head down. She sat up very straight in the sky-blue dress, with both hands flat on the white cloth on either side of where her plate had been, and her mouth pressed shut, and her chin doing the thing that her mother’s chin did; and the tears came down her face in two lines and she did not wipe them, because her hands were busy being flat on the table." },
    { t: 'p', text: "“I’m *fine,*” Kelsey said. Her voice went up on it and cracked. “I’m fine. This is so *stupid.* It’s a *dinner.* It’s just a *dinner,* it’s—Mom, I’m *fine*—”" },
    { t: 'p', text: "Pam’s hand came across the cloth and covered both of hers and held on, and did not pat, and did not say anything." },
    { t: 'p', text: "Mamaw Jean took her own napkin off her lap, folded, and passed it across the table, and when Kelsey did not take it, leaned the whole way over and pressed it into her hand herself, and closed the fingers on it. It was still warm." },
    { t: 'p', text: "Lindsay got up. She came round the table behind Mamaw’s chair and behind her mother’s, and stood at the back of her sister’s chair with both hands on her sister’s shoulders, and looked over the top of Kelsey’s head at the front door of the restaurant, hard and steadily, as at someone who owed her money." },
    { t: 'p', text: "Kelsey cried. She was not loud. She sat in the front window on the square with her mother holding her hands and her grandmother’s napkin in her fist and her sister’s hands on her shoulders, and the next table looked at its own food, and the back room had gone quiet, and she cried until she stopped." },
    { t: 'p', text: "“Okay,” she said, eventually, to the napkin. “Okay. *Sorry.* Okay.”" },
    { t: 'p', text: "“You hush,” Pam said." },
    { t: 'card', kind: 'time', text: "8:50 PM" },
    { t: 'p', text: "Pam paid. She would not hear about it from anybody. She signed the slip in the school-office hand and tipped the boy in the apron more than she would have told Rick." },
    { t: 'p', text: "They stood up. Lindsay helped Mamaw Jean up by stages, one hand under her elbow." },
    { t: 'p', text: "Kelsey took her clutch off the seat of the empty chair. She picked the phone up off the cloth, the way it lay, face down, and put it in the clutch. She had not turned it over once since two minutes past seven." },
    { t: 'p', text: "Then she reached across the empty place and picked up the little card that said *WES.* in her mother’s hand. She looked at it. She folded it once, down the middle, along the crease it already had, and put it into the clutch with the phone, and snapped the clutch shut." },
    { t: 'p', text: "They went out past the back room. The double doors were still open. Nobody at the Tau tables was talking. Bree looked at Kelsey; Kelsey did not look in. Tori had her napkin pressed against her mouth. Jordyn’s phone was not on her knee anymore." },
    { t: 'p', text: "The door opened onto the square, and the warm dark, and shut." },
    { t: 'p', text: "The window table, cleared. A white cloth with crumbs on it at one corner, in a little heap. Four chairs pushed in." },
    { t: 'p', text: "And one that had never been pulled out." },
    { t: 'if', cond: "(s['kelsey.family'] || 0) >= 3", then: [
      { t: 'set', fx: { stat: { 'kelsey.family': -3 } } }
    ], else: [
      { t: 'set', fx: { setStat: { 'kelsey.family': 0 } } }
    ] },
    { t: 'set', fx: { flag: { chairEmpty: true } } }
  ],
  next: 'east'
});
