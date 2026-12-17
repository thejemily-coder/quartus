// S6E05 consulted — "Consulted" — TIER-1 ★ (DECISIONS S6E05-2, -10, -13 / REV-3: the WARMER version). Group A. sc 5, target 1,300.
// Sun Sep 26, 2010, 10:45–11:40 PM. Late walk #9. East from the Kappa Rho side porch, away from Jordan. Reid is at the Zeta vote (the flip chart).
// Her ONE dry line, exact: "I am told I have a dog. I should like it noted that I was not consulted." Then she takes his hand; nobody asked her to.
// c4 s6e05c4_dryline (shots | plain | again) -> s6DryLine. No meters move here (Caroline's meters move only at Griffy).
// REV-3 callbacks, VERIFIED WORDING ONLY: Reid to Wes, Nov 2009, Lambda Nu steps (s1e10): "Just walked right up the stairs and walked you right out."
//   Kelsey, Apr 19 2010, Ed steps (s4e09/DECISIONS): "You pine after her like a dog." Caroline HAS Kelsey's speech from Wes (Mon walk, Apr 19).
//   Caroline heard Reid's Thanksgiving telling herself (s1e10 Dessert, her POV): "Like a Labrador."; Meredith: "Which stairs, darling?" Wes learns the breed HERE.
// She checks his knuckles; never thanks him, never says he should not have, never grades the switch. K20 (short; hers). "Bring a jacket on Tuesday."
// NEVER: her endorsing the cover line; "thank you"; "dog" a second time from her; Kasia's talk; a contraction from her; "Wes" from her.
PART('consulted', {
  title: "Consulted",
  location: "Bloomington · east of Jordan, the side streets",
  time: 'Sun Sep 26, 2010 · 10:45 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The Zetas were voting. They were doing it in a basement off campus, with the flip chart, and the man who ran the flip chart would be at it until midnight. Wes had wound the watch at ten at his desk and sat looking at the phone beside it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "I am walking. Where I am: the Kappa Rho side porch, for four more minutes.", time: 'Sun 10:30 PM' }
    ] },
    { t: 'p', text: "He made it in three. She was on the bottom step in a navy cardigan with her hands in the pockets. When she saw him she came down onto the walk and turned east, away from Jordan, and he fell in beside her. It was the way they had gone on eight other nights. The street had big trees and small porches, and at this hour on a Sunday nobody was out on any of them." },
    { t: 'p', text: "The night was cool. It was the first one of the fall that had been." },
    { t: 'p', text: "She said nothing for half a block. He did not mind her quiet as a rule, but he had not had a word from her since Saturday afternoon. She had stood inside his arm at a tailgate in front of forty Zetas and said that she was expected. An hour after that she had stood at another tent, with a cup in both hands, while Reid told a story with his arm around her. She had said, “Did he,” and then she had not looked at Wes until the gates opened. So he knew what she had been told, and who had told it, and how fondly. He did not know what she had made of it." },
    { t: 'p', text: "She walked with her eyes on the sidewalk ahead of her, the way she looked at a sentence that she had not finished with. Then she spoke to it." },
    { t: 'p', text: "“I am told I have a dog,” she said. “I should like it noted that I was not consulted.”" },
    { t: 'p', text: "She might have been reporting an error in a caption. He nearly laughed. He found that he could not get all the way to it, because there was a parking lot in the way, and a boy’s face, and his own two hands coming up." },
    { t: 'choice', id: 's6e05c4_dryline', style: 'dialogue', prompt: "One line, to the sidewalk, a day and a half late. It is all she means to say about it. Answer her.", options: [
      { tag: 'Joke', text: "“He’s had his shots.”",
        fx: { flag: { s6DryLine: 'shots' }, log: "Sun Sep 26, a late walk. She said one dry thing about Saturday. I answered it the same way." },
        blocks: [
          { t: 'p', text: "“He’s had his shots,” Wes said." },
          { t: 'p', text: "“I shall want the paperwork.”" },
          { t: 'p', text: "She did not smile. Her mouth went out of true on the left side, which he had lately learned to read, and stayed there for three steps. Then it was straight again, and the voice that came next had nothing dry in it." },
          { t: 'p', text: "“Kincaid,” she said. “Your hand.”" }
        ] },
      { tag: 'Truth', text: "“He called you something. I didn’t like it.”",
        fx: { flag: { s6DryLine: 'plain' }, log: "Sun Sep 26, a late walk. She said one dry thing about Saturday. I told her plainly why I had crossed the lot." },
        blocks: [
          { t: 'p', text: "“He called you something,” Wes said. “I didn’t like it.”" },
          { t: 'p', text: "“I have been called it since I was fourteen.” She said it without any heat, as a person gives a date. “It has never once been true, and it has never once mattered.”" },
          { t: 'p', text: "He did not say that it had mattered to him. She had been told how far across the gravel he had got. She looked at him once, sidelong, under a porch light somebody had left on for a cat. Whatever she saw, she seemed able to do without the sentence." },
          { t: 'p', text: "“Your hand,” she said." }
        ] },
      { tag: 'Own it', text: "“I made it about Reid. Again.”",
        fx: { flag: { s6DryLine: 'again' }, log: "Sun Sep 26, a late walk. She said one dry thing about Saturday. I told her what I had turned it into, and that it was the second time." },
        blocks: [
          { t: 'p', text: "“I made it about Reid,” Wes said. “Again.”" },
          { t: 'p', text: "She took four steps on that, and he counted them. On the second of September he had stood in a fraternity yard and said the same man’s name to get out of the same trouble, and that night, on his own porch rail, he had told her he was sorry about that part. He had not expected to be so quick at it the second time." },
          { t: 'p', text: "“I know what you made it about,” she said. “I was told that part as well.”" },
          { t: 'p', text: "That was all she said about it. She did not tell him that it had been clever, or that it had been necessary. She did not tell him to do it differently the next time. She set the sentence down between them on the sidewalk and stepped over it." },
          { t: 'p', text: "“Your hand,” she said." }
        ] }
    ] },
    { t: 'p', text: "He had not got it out of his jacket before she had it. Her left hand came out of the cardigan pocket and went into his pocket after his right one, and brought it out, and kept it. Her fingers went through his. He had not asked for that, tonight or ever. She had put her arm through his on a hundred sidewalks, with people looking, and it was a way of walking. She had taken his hand in a crowd, and on a gearshift. She had not, that he could remember, simply gone down a dark street holding it, with nobody looking at all." },
    { t: 'p', text: "They went a block like that. Her hand was cool from the night and warm in the palm." },
    { t: 'p', text: "At the corner there was a streetlight, and she stopped under it. She lifted his hand into the light and turned it over, and looked at the palm, and turned it back. She looked at the knuckles. She went along them slowly, the four good ones and the fifth, which had sat a little lower than the rest since he was seventeen. The skin was whole, and there was no swelling anywhere." },
    { t: 'p', text: "She did not say what she had been looking for. She let the hand go one finger at a time. Then she took it again, all of it, and walked on." },
    { t: 'p', text: "It was not new, the animal. He had been working on that since yesterday. Reid had given it to him first, last November, at the bottom of the Lambda Nu steps, with pride all over his face. *Just walked right up the stairs and walked you right out.* Then Kelsey had, in April, sitting on the top step of the Education building. *You pine after her like a dog.* One of them had meant it as praise for his girl. The other had meant it as the truth, and had been owed the chance to say it. On Saturday a senior with a cup had said it to amuse a tent. That made three people in a year." },
    { t: 'p', text: "“It’s not the first time,” he said. “The dog.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Kelsey had it in April.”" },
    { t: 'p', text: "“I recall. You gave me her speech on a walk, in her order.”" },
    { t: 'p', text: "“And Reid. Last fall. He said you walked right up the stairs and walked me right out.”" },
    { t: 'p', text: "“I have heard that one told.” She stepped around a place where a root had lifted the sidewalk, and took him around it with her. “At a Thanksgiving table, over the pie, to two families. In that telling you were a Labrador.”" },
    { t: 'p', text: "“A Labrador.”" },
    { t: 'p', text: "“I did not choose the breed. I was occupied. My mother had asked me which stairs.”" },
    { t: 'p', text: "He laughed, and this time he got all the way there. It went out over somebody’s hedge. She waited for it to finish." },
    { t: 'p', text: "“Three people have now selected an animal for you, Kincaid,” she said. “Not one of them thought to ask what I see when you come into a room. I believe that they would be surprised.”" },
    { t: 'p', text: "She did not say by what. Her thumb moved once across the low knuckle and back, and then lay still." },
    { t: 'p', text: "A little farther on she asked him what the boy’s name was." },
    { t: 'p', text: "“Raskin.”" },
    { t: 'p', text: "“Ah.” She considered it for the length of a driveway. “One word, last April. I believe the word was ‘no.’”" },
    { t: 'p', text: "She gave Cam Raskin no more than that. He had got one word from her in the spring, and tonight he got the length of a driveway." },
    { t: 'p', text: "The loop brought them back west by a street with no lamp in the middle of the block. There were two houses there with deep porches and a strip of dark between them, and a maple that had begun to drop its leaves on the walk. She stopped in the dark. She turned and put her free hand flat on his chest, high up, on the breastbone. Rhett’s hand had been on exactly that place on Saturday, to hold him where he stood. Hers did not push. It lay there a moment, and then it took hold of his shirt, and she came up on her toes and kissed him." },
    { t: 'p', text: "It was short. It was not a kiss that was on its way to anything. Her mouth was cool and then warm, and it was closed on his for perhaps three seconds. Then she was down on her heels again, with her hand still closed in his shirt." },
    { t: 'p', text: "“Tuesday we have Wells,” she said. “Wednesday I have the paper.” She smoothed the place on his shirt with her palm. “Bring a jacket on Tuesday.”" },
    { t: 'p', text: "“It’s a library.”" },
    { t: 'p', text: "“I am aware of what it is.”" },
    { t: 'p', text: "She did not say why, and he knew better by now than to dig for it. He walked her to the corner of her own block with her hand in his. Thirty yards short of the side porch she let go of it without hurry, as a person puts a book back on a shelf she means to come back to." },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'p', text: "She went up the walk. He stood under the last tree until the side door had shut and the chain had gone across it. Then he put his right hand back in his jacket pocket, where she had found it, and went home down the far side of Jordan with it closed." }
  ],
  next: 'anonymous'
});
