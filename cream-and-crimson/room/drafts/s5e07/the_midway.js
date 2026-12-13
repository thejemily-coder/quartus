// S5E07 the_midway — "Rule Five" — TIER-1 ★ (Piper). Sat Aug 14, 2010, ~8:40 PM. sc 5 of 26. Group C. Cap 1,500.
// The fence behind the Grandstand; the wheel turning behind them. Keith Urban (M/V) heard over the fence: no titles, no lyrics.
// USER BEAT (DECISIONS S5E07 Q2): "What's this going to be in Bloomington, Lambda?" (verbatim). NOT a non-answer. Wes answers honestly:
//   the roof rules carry to campus; no upkeep; no labels; and he will tell her if that changes. Not a promise of anything but the telling.
//   She numbers it ("That's five. Lambda made a rule.") and, after watching the wheel go round once, says "Okay." and means it.
// c4 s5e07c4_bloomington (plain | rules | ask) -> s5PiperQuestion. Options vary register only; content identical in all three.
// fx spark +1 (cap 20), closer +1 (cap 10), guarded. Seam C internal: sc 8 quotes "She watched the wheel go round first."
// Seam C->D: the ladder, the chain and the combination (sc 22 opens on them); "Track opens when I say."
// NEVER: "girlfriend"; "exclusive"; a yes; a no; Caroline; Hannah; October foreshadowed in dialogue; Piper's interior.
// Flags: s5PiperQuestion.
PART('the_midway', {
  title: "Rule Five",
  location: "Indianapolis · the State Fairgrounds, behind the Grandstand",
  time: 'Sat Aug 14, 2010 · 8:40 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The fence ran along the back of the Grandstand between a row of portable toilets and a gravel service road, chain-link with green windscreen zip-tied to it, and the windscreen had torn at the bottom where a great many people before them had sat down against it. Piper sat down in the torn place as if she had a ticket for it. Behind them the Midway went on, and the wheel turned over everything, slow, lit up in rings." },
    { t: 'p', text: "On the other side of the fence Keith Urban was playing to a full grandstand of people who had paid. Forty yards out they got the bass through the ground and about half of the words, and the crowd singing the other half back at him, late." },
    { t: 'p', text: "“I don’t like him,” Piper said. Then the chorus came round and she sang the entire thing under her breath, every word, without moving anything but her mouth, and stopped exactly when it stopped. “I don’t,” she said. “That’s not liking. That’s *exposure.* Nana Lou had him on in the kitchen for two straight years. I know all of it. I didn’t ask to.”" },
    { t: 'p', text: "He sat down next to her against the fence. The gravel was still warm. Her shoulder was against his, and she had her lemon shake-up cup between her knees with nothing in it but ice. Somewhere past the toilets a man was explaining to another man how to get to Lot 4." },
    { t: 'p', text: "The song ended. The crowd made the sound a crowd makes, which through a windscreen was like surf. Piper rattled the ice in the cup and did not look at him." },
    { t: 'p', text: "“What’s this going to be in Bloomington, Lambda?”" },
    { t: 'p', text: "There was no booth in it. It was her own voice, at about half its usual speed, the one she had used once to a photograph of her mother. She asked it of the wheel. She did not turn her head." },
    { t: 'beat', text: "He didn’t answer right away." },
    { t: 'p', text: "It was not because he did not have one. He had had it since a roof in May, since a phone call he had made in May to tell her two true things before anything happened. He had been carrying it all summer the way you carry your keys, and he had known it was there, and he had never had to take it out. Now he took it out and looked at it to make sure it was still the right one. It was. Nothing about it had changed since Speedway, except that it was nearer. She had asked him plainly, and she was owed it plainly. He found he wanted to give it to her that way." },
    { t: 'choice', id: 's5e07c4_bloomington', style: 'dialogue', prompt: "*“What’s this going to be in Bloomington, Lambda?” The honest answer. In what register.*", options: [
      { tag: 'Plain', text: "Say it flat, in his own words.",
        fx: { flag: { s5PiperQuestion: 'plain' }, log: "Sat Aug 14, behind the Grandstand. Piper asked what we'd be in Bloomington. I told her straight: the same as here, and I'd tell her if that changed." },
        blocks: [
          { t: 'p', text: "“The same thing it is here,” Wes said. “Your rules. They come with us. Nobody keeps anything up. Nobody puts a name on it.” He watched the wheel, because she was watching it. “And one more, and this one’s mine. If that changes for me, you hear it from me. First. Before it’s anything.”" },
          { t: 'p', text: "He made himself say the last part too. “That’s not me promising you something. It’s just the telling. That’s the only part I’m promising.”" }
        ] },
      { tag: 'Her rules', text: "Say it in her rule language. Rule five.",
        fx: { flag: { s5PiperQuestion: 'rules' }, log: "Sat Aug 14, behind the Grandstand. Piper asked what we'd be in Bloomington. I gave her rule five: the roof rules come to campus, and I tell her if that changes." },
        blocks: [
          { t: 'p', text: "“Roof rules,” Wes said. “All four. They come down 37 with us. Rule two still stands: nobody says anything up there they have to maintain. No upkeep. No names on anything.” He watched the wheel, because she was watching it. “And there’s a five. I’m making it up now. If that changes for me, you hear it from me. First. Before it’s anything.”" },
          { t: 'p', text: "He made himself say the last part too. “Five’s not a promise. It’s a telling. That’s the only part I’m promising.”" }
        ] },
      { tag: 'Ask', text: "Ask what she wants it to be. Hear it. Then say it.",
        fx: { flag: { s5PiperQuestion: 'ask' }, log: "Sat Aug 14, behind the Grandstand. Piper asked what we'd be in Bloomington. I asked her first, then told her: the same as here, and I'd tell her if that changed." },
        blocks: [
          { t: 'p', text: "“What do you want it to be?”" },
          { t: 'p', text: "“I asked first.” She rattled the ice. Then, because he waited: “Fine. I want the roof, three blocks from my bed instead of a cornfield from it. I want to not need a car to see you. That’s the whole list. That’s not a lot of list.”" },
          { t: 'p', text: "“Okay. Then it’s that.” He watched the wheel, because she was watching it. “Same rules. They come with us. Nobody keeps anything up. Nobody puts a name on it. And one more, and this one’s mine. If that changes for me, you hear it from me. First. Before it’s anything.” He made himself say the last part too. “That’s not a promise. It’s just the telling. That’s the only part I’m promising.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "Piper held up one hand and counted on it, folding the fingers down against her thumb. One, nobody has to answer anything. Two, no upkeep. Three, the roof stays on the roof. Four, tell her Doug says hi. She got to the thumb and held it up by itself." },
    { t: 'p', text: "“That’s five,” she said. “Lambda made a rule.”" },
    { t: 'p', text: "She said it to the thumb, wondering, as if she had found a coin in a coat she had worn all year." },
    { t: 'p', text: "Then she was quiet. She put the hand down and looked past him at the wheel. It was coming round with a car near the top, gold, rocking a little where somebody in it had leaned out to look, and she watched it all the way over the top and down the far side and round the bottom, where a boy unlatched the bar, and up again, until it came back to the top where it had started. The whole of one turn. She did not say anything while it went round, and he did not either." },
    { t: 'p', text: "“Okay,” said Piper." },
    { t: 'p', text: "It was not the okay she used to close a call. It was not the one she had given him in July about north, either, the whole one with nothing folded inside it. It was just the word, said once, and she meant it, and she let him see that she meant it. Then she looked away from him, back at the fence, as if the fence had said something." },
    { t: 'p', text: "Over the fence the drummer started the next one. The crowd knew it from the first bar and went up like a flock of birds." },
    { t: 'p', text: "Wes sat with his back against the warm wire and let the bass come through it into his spine. He had thought it would feel like signing something. It did not. It felt like the night in May when he had rung her and told her two true things before anything had happened, and hung up lighter than he had dialed. He had given her the one thing he was sure he could keep, and nothing he was not sure of, and she had counted it on her hand like it was worth having. Nobody had ever counted one of his on a hand before." },
    { t: 'p', text: "He liked her. It was not complicated, and it did not need to be anything else to be true. He liked the way she sat in a torn place in a fence as if it had been saved for her, and the way she had chosen to ask him there, at a fair, with a song she pretended to hate going over the top of it, so that neither of them would have to hear it too clearly." },
    { t: 'p', text: "“Sig Theta moves in the twentieth,” Piper said, in a businesslike voice, as if they had been talking about this all along. “Work week. Paint the hallways, wash the chapter room, girls on ladders crying about their nails. They put me on a team.” She found the shake-up cup and tipped the last of the ice into her mouth and talked round it. “There’s a fire escape on the back of the house. The ladder to the roof comes down off the second landing, and it’s been chained to the rail since a girl fell off it in 2004, and they put a combination lock on the chain, and I have the combination.”" },
    { t: 'p', text: "“How do you have the combination?”" },
    { t: 'p', text: "“I asked the house manager in April what it was, in a voice like I was supposed to know it. Nobody’s ever asked her anything in that voice. She told me in two seconds.” She crunched the ice. “Four, one, one. Don’t write it down. I’m only telling you so you know there is one.” She looked at him sideways, finally. “Track opens when I say.”" },
    { t: 'p', text: "“Copy.”" },
    { t: 'p', text: "“Don’t copy,” she said, but she was pleased with it." },
    { t: 'p', text: "They stayed for two more songs, and she sang all the choruses under her breath and denied each of them. Then they walked out to the hayfield the long way round, past the barns, where the animals were asleep and the 4-H kids were asleep on cots beside them. Piper walked a step ahead of him through the Swine Barn with her hands in her back pockets, reading the names on the cards out loud in a whisper, so as not to wake anybody, and scoring the names. A sow called Duchess got a nine. A boar called Gary got a four, and then, on appeal, after Piper had looked at him a while, a six. At the World’s Largest Boar she stopped and stood at the rail without saying anything at all, and he stood next to her, and the boar breathed in and out like the ocean, and she did not score him. “Some things you don’t,” she said, and walked on. In the lot she put her hand in his back pocket, flat, and kept it there for the length of one row of cars. At the end of the row she took it out, because the Accord was in the next row and her hatchback was in the one after that, and they were two people who had driven separately to a fair." }
  ],
  next: 'night_six'
});
