// S6E06 after_deadline — "After Deadline" — TIER-1 ★ (DECISIONS S6E06-4, S6E06-8 / REV-1, S6E06-12 / REV-5). Group A. sc 10, target 3,200 (incl. Kasia cutaway ~180).
// Wed Oct 6, 2010, 11:45 PM to Thu Oct 7, 12:50 AM. Ernie Pyle Hall, the IDS basement (the Seventh Street door). Cutaway: Thu 1:10 AM, Kappa Rho front hall (Kasia, exterior).
// HURT, NOT ANGRY. No fight, no ultimatum, no count of girls. Most of the scene is him holding her against his chest (standing at the copy desk; then the couch
//   by the morgue files). K25-K27 inside the holding, slow, not building; clothes as they are; no hand under anything.
// She never endorses the cover: "Do not. Whatever it was for, I will not have it handed to me as a reason."
// c10 s6e06c10_basement (sorry | true | wait) -> s6Basement. Branch color from s6UnionRetold (cut | table | grin), one exchange each.
// c11 s6e06c11_stop (plain | named | half) -> s6StopAsked. Her answer VERBATIM, once: "I want you to not need to." REV-1: NEITHER SAYS MORE (the sheet's
//   "That is not an instruction..." follow-up is dropped per REV-1). He promises nothing. wantQ +1.
// He tells her NOTHING about Piper / the warning / Saturday: one interior paragraph, unsaid.
// His "Caroline" ONCE; her "Wes" ONCE (the reply). No contractions from her. Her eyes are wet once ("I mind."); she does not cry on the page.
// Effects: s6Basement, s6StopAsked, s6PencilSkipped, s6KasiaSawLate; caroline.bond +1 (< 45); wantQ +1.
// NEVER: "Not yet." / "I'm not going anywhere." / "I had counted on it."; a step; a promise to stop; Reid mocked; a radio; Kasia's interior.
PART('after_deadline', {
  title: "After Deadline",
  location: "Ernie Pyle Hall · the IDS basement",
  time: 'Wed Oct 6, 2010 · 11:45 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The door on the Seventh Street side was at the bottom of four concrete steps, under a bulb in a wire cage. It was steel and it had no handle on the outside. He had been standing across the street since half past eleven. At a quarter to twelve he went down the steps and knocked twice." },
    { t: 'p', text: "She opened it herself. She had on the gray cardigan from noon. There was a pencil pushed through her hair at the back, and a smear of graphite along the side of her hand. She looked at him and stood aside. She did not say his name." },
    { t: 'p', text: "He had been in the newsroom by daylight. It was different after the pages had gone. Most of it was dark. One bank of fluorescents was on over the copy desk, and under it the terminals were asleep and the chairs were pushed in anyhow. The wastebaskets were full of proofs. A radiator along the wall knocked every little while like a man with a wrench. There was nobody else. The paper was in a truck by now, on its way to a plant that he had never seen." },
    { t: 'p', text: "On her desk, at the end of the row, a sheet of typescript lay face down with a pencil across it." },
    { t: 'p', text: "It was tomorrow’s column for Chicago. On Wednesdays that fall she had brought it up the hill to his house, in pencil, and sat on his floor with the door open while he read it. Today she had not brought it. She had not texted to say that she would not. He looked at it, and she saw him look, and she did not offer it." },
    { t: 'set', fx: { flag: { s6PencilSkipped: true } } },
    { t: 'p', text: "She did not sit down. She went as far as the end of the copy desk and turned around and put one hand flat on it. She had had eleven hours to get it ready, and it came out ready." },
    { t: 'p', text: "“I am not angry,” she said. “I want that understood first, because you will look for it. I looked for it myself. It is not there.”" },
    { t: 'p', text: "He stood where he was, six feet off, with his hands at his sides." },
    { t: 'p', text: "“I had heard. Not from you. It reached our lunch table in about four days, which is slow for the row. I had the name. I had the television, and the stairs, and that she was amusing about it.” Her voice was level and rather low. “And I know that you did not arrange it. She told it herself, at his table, for her own reasons. You were not making doorways. You had told me that you were done with them, and you were. I know all of that. I knew it at noon.”" },
    { t: 'p', text: "He had not known that she had it. She had had it for two weeks. She had walked beside him on nine or ten sidewalks with it, and sat on a bench, and had not once set it down in front of him. She had said *you were*, and it was true of the doorways. It had not been true of the week since, and she did not know that, and he let the sentence stand." },
    { t: 'p', text: "“It did not help,” she said. “I sat next to him and he told it to me as a present. As a thing that I would enjoy. He did her voice. He was so pleased with you.” She stopped. She looked at the hand on the desk, and went on. “And I do not like thinking of you with someone. I had to think of it for six minutes with my face arranged. I have never had to do that with you sitting across from me.”" },
    { t: 'p', text: "The radiator knocked." },
    { t: 'p', text: "“I have no standing to mind,” she said. “I have looked at that from every side. I went home at five and looked at it again. I have no standing whatever.” She lifted her eyes to him. They were wet, and she did nothing about it, and nothing fell. “I mind.”" },
    { t: 'p', text: "He would have known what to do if she had shouted. In September she had been angry with him for a week, and he had stood in it and argued and kissed her in an alley, and it had been a kind of weather. This was not weather. She stood under a bank of lights with graphite on her hand and told him quietly that he had hurt her, and she was taking care to be fair to him as she said it. He had never felt worse about anything he had done on purpose." },
    { t: 'choice', id: 's6e06c10_basement', style: 'dialogue', prompt: "She is not angry. She has said so, and it is true. She is six feet away with one hand on the copy desk.", options: [
      { tag: 'Sorry', text: "“I’m sorry.”",
        fx: { flag: { s6Basement: 'sorry' }, log: "Wed Oct 6, the basement after deadline. She told me she was not angry, and that she minded. I said I was sorry." },
        blocks: [
          { t: 'p', text: "“I’m sorry,” he said." },
          { t: 'p', text: "She shook her head once. It was not a refusal." },
          { t: 'p', text: "“You are apologizing for the wrong thing,” she said, “and I cannot tell you the right one.” Her hand came up off the desk and turned over. “Come here anyway.”" },
          { t: 'p', text: "He went. It was three steps." }
        ] },
      { tag: 'Truth', text: "“I hated it. Every word, with you sitting there.”",
        fx: { flag: { s6Basement: 'true' }, log: "Wed Oct 6, the basement after deadline. She told me she was not angry, and that she minded. I told her I had hated every word of it." },
        blocks: [
          { t: 'p', text: "“I hated it,” he said. “Every word. With you sitting there.”" },
          { t: 'p', text: "“Good,” she said." },
          { t: 'p', text: "She took a breath. He watched her examine the word, as she would have examined one in a column." },
          { t: 'p', text: "“That is unkind of me,” she said. “Good.”" },
          { t: 'p', text: "Her hand came up off the desk and turned over, palm up. He went. It was three steps." }
        ] },
      { tag: 'Wait', text: "Say nothing. Pull the other chair around, and wait.",
        fx: { flag: { s6Basement: 'wait' }, log: "Wed Oct 6, the basement after deadline. She told me she was not angry, and that she minded. I said nothing. I pulled a chair around and waited." },
        blocks: [
          { t: 'p', text: "He did not say anything. There was nothing he could say that she had not already said better. He took the nearest chair by its back and turned it around to face her, a yard from his own knees, and sat down on the edge of a desk. He waited." },
          { t: 'p', text: "She looked at the chair. She looked at him. She did not take it." },
          { t: 'p', text: "“You are going to make me cross the room,” she said." },
          { t: 'p', text: "He stood up. She crossed it. It was three steps, and she took them." }
        ] }
    ] },
    { t: 'p', text: "She put her forehead down on his collarbone and stood there, and he put both arms around her. Her hands went in under his jacket and lay flat on his back, over the shirt. She was not holding on to him. She was resting her weight against him, and he took it." },
    { t: 'p', text: "He did not say anything. He held the back of her head. After a while he drew the pencil out of her hair and set it on the copy desk behind her, and her hair came down over his hand." },
    { t: 'if', cond: "f.s6UnionRetold === 'cut'", then: [
      { t: 'p', text: "“You shortened it,” she said, into his shirt. “I noticed. I am not going to thank you for the editing.”" },
      { t: 'p', text: "“I wasn’t looking for it.”" },
      { t: 'p', text: "“No. That is why I mention it.”" }
    ] },
    { t: 'if', cond: "f.s6UnionRetold === 'table'", then: [
      { t: 'p', text: "“You looked at the table,” she said, into his shirt. “I looked at my sandwich. We were a pair.”" },
      { t: 'p', text: "“I could hear you.”" },
      { t: 'p', text: "“I was not making any sound.”" },
      { t: 'p', text: "“That’s what I could hear.”" }
    ] },
    { t: 'if', cond: "f.s6UnionRetold === 'grin'", then: [
      { t: 'p', text: "“You smiled for them,” she said, into his shirt." },
      { t: 'p', text: "“I did.”" },
      { t: 'p', text: "“I know why. I watched you hate it.” Her hands pressed once, flat, on his back. “That was the only part of the hour that I could stand.”" }
    ] },
    { t: 'if', cond: "f.s6UnionAfter === 'plain'", then: [
      { t: 'p', text: "“I received your text,” she said, a little later. “I did not answer what it said. It was kind, and I did not wish to be kind back. Not at one o’clock.”" }
    ] },
    { t: 'if', cond: "f.s6UnionAfter === 'ask'", then: [
      { t: 'p', text: "“You did not put a question mark on it,” she said, a little later. “I noticed. I answered it anyway.”" }
    ] },
    { t: 'if', cond: "f.s6UnionAfter === 'nothing'", then: [
      { t: 'p', text: "“You did not text me this afternoon,” she said, a little later. “I looked. That was correct of you, and I minded that as well.”" }
    ] },
    { t: 'p', text: "They stood there a long time. The lights hummed. He could feel her breathe. For the first minute it was high and careful, the way a person breathes who is deciding not to do something. Then it came down. Her shoulders came down with it, an inch, under his arm." },
    { t: 'p', text: "“There is a couch,” she said finally, without lifting her head. “It is a disgrace. It is by the morgue.”" },
    { t: 'p', text: "It was against the back wall, past the last row of desks, where the light gave out. It stood between two banks of steel filing cabinets that held every issue back to the war. It was brown, and it had been brown for a long time, and one arm was mended with gaffer’s tape. He sat down in the corner of it and leaned back. She stepped out of her shoes. She sat down against him, sideways, and put her feet up on the cushions and her back to the room, and laid her head on his chest." },
    { t: 'p', text: "He put his arms around her again. His chin was on her hair. Her ear was over his heart, and she could certainly hear what it was doing, and she did not remark on it." },
    { t: 'p', text: "That was most of the hour." },
    { t: 'p', text: "They did not talk much. She lay against him and he held her, and now and then one of them said something small, and it was answered, and then there was another long stretch of the radiator. Across the room a printer woke up and ran its rollers and went back to sleep. He had held her before. He had held her in a car above a lake eight days ago with her skin against his shirt and wanted everything. He wanted nothing tonight that he did not have. He would have sat there until morning." },
    { t: 'p', text: "She was heavier than she looked, lying like that, with nothing held back. Her hair smelled of pencil shavings and of the cold cream that she used. One of her hands lay open on his stomach, palm down, and the other was folded under her own cheek. His left arm went to sleep under her shoulder in the first ten minutes. He left it where it was. He would not have moved it for money." },
    { t: 'p', text: "“It has happened again,” she said, some while in. “Tomorrow’s page one. ‘Council weighs parking amid complaints.’”" },
    { t: 'p', text: "“Amid.”" },
    { t: 'p', text: "“Amid. I was overruled by a sophomore with a pica ruler.” Her voice was nearly asleep. “I shall outlive him.”" },
    { t: 'p', text: "Later she said, “Tell me about Isaiah again. Slowly. You told it on Monday from a curb, and I had a meeting.”" },
    { t: 'p', text: "He told her. He told her about the gym in the dark, and forty-one out of fifty, and Isaiah sitting down first with two fingers on his own wrist before anybody could tell him to. He told her about the fish tank in the waiting room, and Simone with a paperback open at one page for an hour. He told her how Isaiah had come out with the folder and looked at Simone and not at him. Same as before. Come back in January." },
    { t: 'p', text: "“And she fixed his collar,” Caroline said." },
    { t: 'p', text: "“You remembered that.”" },
    { t: 'p', text: "“You told me on Monday, from a curb. I had two minutes, and I have had it since. One does that. One cannot very well hit him.” She was quiet. “I am glad. I said that the Ambassador was pleased. That was for his benefit. I am glad.”" },
    { t: 'p', text: "Some time after that she turned her face up." },
    { t: 'p', text: "He kissed her. It was slow, and it stayed slow. Her mouth was soft and a little dry from the building, and she kissed him as though she had all night. Her hand came up and lay along his jaw. Neither of them tried for more. He kissed the corner of her mouth, and her cheekbone, which was warm, and the skin beside her eye. She let him. Then she put her head back down on his chest. It had all been done quietly." },
    { t: 'p', text: "“It has gone up again,” she said, to his shirt." },
    { t: 'p', text: "“What has?”" },
    { t: 'p', text: "“Your pulse. I had gotten it down to sixty-six. I was rather proud. Now I shall have to begin over.”" },
    { t: 'p', text: "“You’ve been counting.”" },
    { t: 'p', text: "“I have had my ear on it for half an hour, Kincaid. What did you suppose that I was doing?”" },
    { t: 'p', text: "The radiator knocked. He counted eleven between that one and the next." },
    { t: 'p', text: "“Ruth Ann wrote something down yesterday,” she said, “when you told her that it was Kelley. I read it upside down. It was a dosage calculation. She did not believe you, and she had the decency to do arithmetic about it instead.”" },
    { t: 'p', text: "“She’s not wrong.”" },
    { t: 'p', text: "“She is very seldom wrong. It is restful.”" },
    { t: 'p', text: "She turned her face up a second time, and this one was longer. She had her fingers in the front of his shirt, closed on the cloth and not on a button. He had his hand spread on her back over the cardigan, and he kept it there. He could feel each breath she took come up under his palm. It was the gentlest that they had been with each other since July. He kissed her like someone carrying a full glass across a room." },
    { t: 'p', text: "Her head went back down. Her hand stayed in his shirt." },
    { t: 'p', text: "He lay there with it. After a while it seemed to him that he owed her one plain piece of the truth about noon, and what he could say in its defense. He had seen Reid’s shoulders. He started toward it." },
    { t: 'p', text: "“Reid thinks—”" },
    { t: 'p', text: "“Do not,” she said." },
    { t: 'p', text: "She had not moved. She said it against his chest, clearly, without any heat." },
    { t: 'p', text: "“Do not. Whatever it was for, I will not have it handed to me as a reason.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I had it handed to me across a tray today, with a kiss on the head. I shall not have it handed to me twice.”" },
    { t: 'p', text: "He shut his mouth on the rest of it. She was right. He had been about to give her, as a comfort, the same thing that had hurt her. He tightened his arms a little instead, and she allowed that." },
    { t: 'p', text: "“He is not a fool,” she said, a minute later. “I will not have you think that he is one because of today. He was being kind. He had a thing that he thought was delightful and he brought it to me. That is the difficulty. If he had been unkind, I could have been angry, and I should have had something to do with my hands.”" },
    { t: 'p', text: "“I don’t think he’s a fool.”" },
    { t: 'p', text: "“No. You never have. I have noticed that about you, and I have not known where to put it.”" },
    { t: 'p', text: "The third time he did not wait for her. He bent his head and found her mouth, and she made a small sound and came up to meet him. It went on. It did not build. Her hand opened on his chest and closed again. When it was over she turned her face into his shirt, with her forehead against his breastbone, and stayed like that. He put his mouth down against her hair." },
    { t: 'p', text: "He had not planned to ask it. He had carried the question for weeks, and he had never found a place to ask it where it would not sound like a bargain. It did not feel like a bargain tonight. She had told him where she stood. He wanted to know what she would have of him." },
    { t: 'choice', id: 's6e06c11_stop', style: 'dialogue', prompt: "Her head is on your chest and your mouth is against her hair. Ask her quietly.", options: [
      { tag: 'Plain', text: "“Do you want me to stop?”",
        fx: { flag: { s6StopAsked: 'plain' }, log: "Wed Oct 6, the basement. I asked her if she wanted me to stop. She said, 'I want you to not need to.'" },
        blocks: [
          { t: 'p', text: "“Do you want me to stop?” he said, into her hair." },
          { t: 'p', text: "He did not say stop what." },
          { t: 'p', text: "She was still for long enough that he heard the radiator twice." },
          { t: 'p', text: "“I want you to not need to,” she said." }
        ] },
      { tag: 'Named', text: "“The others. Do you want me to stop?”",
        fx: { flag: { s6StopAsked: 'named' }, log: "Wed Oct 6, the basement. I asked her if she wanted me to stop seeing the others. She said, 'I want you to not need to.'" },
        blocks: [
          { t: 'p', text: "“The others,” he said, into her hair. “Do you want me to stop?”" },
          { t: 'p', text: "He felt the two words land in her. He had said *them* to her only in arguments, never in a question. She was still for long enough that he heard the radiator twice." },
          { t: 'p', text: "“I want you to not need to,” she said." }
        ] },
      { tag: 'Half', text: "“Do you want me to—”",
        fx: { flag: { s6StopAsked: 'half' }, log: "Wed Oct 6, the basement. I started to ask her if she wanted me to stop. She answered before I finished: 'I want you to not need to.'" },
        blocks: [
          { t: 'p', text: "“Do you want me to—” he said, into her hair." },
          { t: 'p', text: "“I want you to not need to,” she said." },
          { t: 'p', text: "She had not waited for the verb. She had had the answer ready for longer than he had had the question." }
        ] }
    ] },
    { t: 'if', cond: "(s.wantQ || 0) < 4", then: [ { t: 'set', fx: { stat: { wantQ: 1 } } } ] },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "She said it quietly and without a contraction. Nothing came after it." },
    { t: 'p', text: "He did not promise her anything. He had no promise that would have been worth her hearing. He held her, and she pressed her face a little harder against him and kept it there, and neither of them said another word about it." },
    { t: 'p', text: "There was one more thing that he could have said, and it had a Saturday in it. He lay with Caroline’s weight on his chest and went over the reasons for not saying it. She had arranged her face over one girl today, for six minutes, in public. Tonight was not the night to hand her a second. That was true, and it was also very convenient, and he knew that it was. He did not say it." },
    { t: 'p', text: "A long while went by. The printer woke and slept." },
    { t: 'p', text: "“Caroline,” he said." },
    { t: 'p', text: "He had not meant anything by it except that she was there." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "She said it in the same way. Then she sat up. She pushed her hair back with both hands and looked at the clock over the copy desk, which was a school clock and four minutes fast." },
    { t: 'p', text: "“Walk me to the corner. Not the row. It is ten to one.”" },
    { t: 'p', text: "She found her shoes. She went down the room, turning off nothing, and took her coat from the back of her chair. The column was still face down on the desk with the pencil across it. She looked at it and left it there." },
    { t: 'p', text: "“You will read it in print tomorrow, like everyone in Chicago,” she said. “Eleven-fifteen. The lot. Bring your one note.”" },
    { t: 'p', text: "“I only get one?”" },
    { t: 'p', text: "“You have only ever had one. Tonight was not a precedent.”" },
    { t: 'p', text: "She put the coat on. At the steel door she stopped with her hand on the bar. She did not turn around." },
    { t: 'p', text: "“I am still not angry,” she said. “I checked again, just now. I thought that you should have it for the walk home.”" },
    { t: 'p', text: "She pushed the bar, and the cold came down the four steps. He walked her to the corner and not the row. She kept her arm through his the whole way, on Seventh Street, at one in the morning, and they met nobody. At the corner she took it back. He watched her go up the hill under the lamps with her coat open and her hair down." },
    { t: 'card', kind: 'time', text: "Thu Oct 7 · 1:10 AM · Kappa Rho, the front hall" },
    { t: 'p', text: "Kasia Kowalczyk was on the fourth stair with a mug of tea gone cold and a problem set on her knees. She had on a sweatshirt with ink on the cuff. The lamp on the hall table was the only one lit." },
    { t: 'p', text: "The front door opened. Caroline came in with her coat already off her shoulders and halfway down her arms. Her hair was down. It had gone out that morning pinned. There was a crease across the left side of her cardigan, high up, of the kind a seam leaves. Her eyes were pink at the rims and her nose was not. She shut the door with both hands, quietly, and turned, and saw the stairs." },
    { t: 'p', text: "They looked at each other." },
    { t: 'p', text: "“Deadline,” Caroline said." },
    { t: 'p', text: "“Mm,” said Kasia." },
    { t: 'p', text: "Caroline came up the stairs. She went around Kasia’s knees on the wall side, with the coat over her arm, and up to the landing and out of sight. A door closed above, softly." },
    { t: 'p', text: "Kasia looked at the front door for a count of three. Then she looked at the page on her knees, found her place with the pencil, and wrote down a number." },
    { t: 'set', fx: { flag: { s6KasiaSawLate: true } } }
  ],
  next: 'witness'
});
