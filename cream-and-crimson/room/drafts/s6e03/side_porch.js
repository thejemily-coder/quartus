// S6E03 side_porch — "The Side Porch" — TIER-1 ★ (DECISIONS S6E03-2: the fight turns on THE VOLUME AND HER STAKE, not strategy). Group A. sc 21, target 1,900.
// Fri Sep 17, 2010, 11:22 to 11:31 PM. The side porch of Lambda Nu. In earshot: Rhett (step, cigarette), Kasia (doorway, silver camera),
//    Teo (tray of cookies), Jalen Mayfield and Keegan Wendt (two of the freshmen from rush; RUSHEES, not pledges; bid night is Sep 27).
// Reads s6Aisha (sorry | second | gone): separate text. c9 s6e03c9_first (quiet | what | say) -> s6FightFirst; wes.temper +1 on quiet (guarded).
// c10 s6e03c10_reply (entitled | loud | stand) -> s6FightReply. Fixed on every path: caroline.jealous +1 (< 40), wes.exposure +1 (< 40), s6FirstRaised.
// FIXED (user): "It's every week. It's the whole row." / "I'm not entitled to an opinion and I have one." Her ONLY contractions this episode.
// Aisha was not cover and Caroline says so ("That was not for Reid. You liked her."); he does not lie ("I did."). Wes is sober (drives north at 12:30).
// NEVER: strategy; "cover"; an ultimatum; tears; a third contraction; anyone intervening; Kasia speaking; Wes louder than her; "Wes".
PART('side_porch', {
  title: "The Side Porch",
  location: "Phi Lambda Nu · North Jordan Avenue, the side porch",
  time: 'Fri Sep 17, 2010 · 11:22 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The side porch was four boards deep. It had a rail, a blue recycling bin, and one yellow bulb with moths at it. The party came through the wall as bass, with the treble left behind." },
    { t: 'if', cond: "f.s6Aisha === 'sorry'", then: [
      { t: 'p', text: "He had said *sorry* to a girl in the middle of her sentence. The word was still in his mouth when the screen door shut behind him." }
    ] },
    { t: 'if', cond: "f.s6Aisha === 'second'", then: [
      { t: 'p', text: "He had told a girl *one second*. It had been a good many more than one by the time the screen door shut behind him." }
    ] },
    { t: 'if', cond: "f.s6Aisha === 'gone'", then: [
      { t: 'p', text: "He had left a girl in the middle of her sentence without a word. He had not looked back to see what she did with the end of it. The screen door shut behind him." }
    ] },
    { t: 'p', text: "The side yard ran down to a hedge. There was a grill table out there with a string of Christmas lights over it that somebody had hung in August and plugged in tonight. It was dry enough that the grass crackled when anyone crossed it." },
    { t: 'p', text: "Caroline was at the rail with her back to him. She had both hands on it. She had on the gray sweater and a dark skirt, and her shoulders were level." },
    { t: 'p', text: "They were not alone. He saw that and did not stop for it. Rhett sat on the bottom step with a cigarette that the house rules did not allow him. Two of the freshmen from rush stood by the recycling bin with red cups of pop: Jalen Mayfield, who had learned every brother’s name in a week, and Keegan Wendt. Teo was coming along the side of the house from the kitchen with a tray of cookies for the grill table. The screen door opened again at Wes’s back. Kasia stood in it, with the silver camera on its strap." },
    { t: 'p', text: "He had the clicker in his pocket and a wristband on, and he had had nothing all night but Coke. He was going to hear every word of this at its real size." },
    { t: 'p', text: "She did not turn. For the better part of a minute she said nothing, and he said nothing. By the bin the two freshmen went on with a conversation about a dining hall. It got slower as it went. Rhett’s cigarette burned down a quarter inch. Her knuckles were white on the rail. He had seen that hand shake on a gear lever eight days ago. It was not shaking now. It was holding on." },
    { t: 'choice', id: 's6e03c9_first', style: 'dialogue', prompt: "The side porch. Her back, her hands on the rail. Five people within twenty feet.", options: [
      { tag: 'Quiet', text: "“Keep your voice down.”",
        fx: { flag: { s6FightFirst: 'quiet' }, log: "Fri Sep 17. On the side porch, before she had said a word, I told her to keep her voice down." },
        blocks: [
          { t: 'p', text: "“Keep your voice down,” he said." },
          { t: 'p', text: "It came out sharp. It was the voice he had for a sophomore with a cup at the front door, and he heard that a half second too late." },
          { t: 'if', cond: "(s['wes.temper'] || 0) < 15", then: [ { t: 'set', fx: { stat: { 'wes.temper': 1 } } } ] },
          { t: 'p', text: "“I have not said anything yet,” she said to the yard." },
          { t: 'p', text: "She turned round. Then she did." }
        ] },
      { tag: 'Ask', text: "“What was that.”",
        fx: { flag: { s6FightFirst: 'what' }, log: "Fri Sep 17. On the side porch I asked her what that had been." },
        blocks: [
          { t: 'p', text: "“What was that,” he said." },
          { t: 'p', text: "“That was me, leaving a room. I am permitted to leave a room.”" },
          { t: 'p', text: "She said it to the yard, quite evenly. Then she turned round, and it was not even any longer." }
        ] },
      { tag: 'Push', text: "“Say it.”",
        fx: { flag: { s6FightFirst: 'say' }, log: "Fri Sep 17. On the side porch I told her to say it." },
        blocks: [
          { t: 'p', text: "“Say it,” he said." },
          { t: 'p', text: "“I do not want to say it.”" },
          { t: 'p', text: "“Say it anyway.”" },
          { t: 'p', text: "She turned round." }
        ] }
    ] },
    { t: 'p', text: "“It’s every week. It’s the whole row.”" },
    { t: 'p', text: "He had never heard her raise her voice. He heard it now, and so did the side yard." },
    { t: 'p', text: "It was not a scream. There was nothing wild in it. It was Caroline at twice her volume. He would have called that a small thing in anybody else. In her it was a different person. Every consonant was still where it belonged. It carried to the hedge." },
    { t: 'p', text: "And she had dropped a letter out of a word, twice, in six words. He heard them go." },
    { t: 'p', text: "“I can count, Kincaid. I do it for a living. I have counted four since August and I do not suppose I have the whole ledger.”" },
    { t: 'p', text: "“I hear it at breakfast. I hear it in the line for coffee. I am told it by girls who suppose that they are being kind to me. I say ‘Is that so,’ and I pass something.” Her voice had not come down. “I sat in a chair on your porch for ten minutes tonight and I was pleasant. I have been pleasant since Saturday. I am extremely tired of it.”" },
    { t: 'p', text: "“Whitlock,” he said. It was the name they kept for porches, and he used it for that." },
    { t: 'p', text: "“Yes. That is who is speaking. Your friend Whitlock. I am told that she is very understanding.” She did not lower her voice for it. “I am told so by everyone. It is the best-known thing about me on this street.”" },
    { t: 'p', text: "By the bin, Keegan Wendt had given up on the dining hall. Nobody was pretending to talk now." },
    { t: 'p', text: "She did not have it. She had one name that he knew of, given to her over a salad, and the number that the row passed from porch to porch. She knew the number for hearsay, and she had called it that. He stood in front of her with the true count in him. It was a good deal more than four, and she had never been given a word of it." },
    { t: 'p', text: "On the step Rhett had not turned his head. He was looking at the hedge with great attention, like a man at a play he has been asked not to review. In the doorway Kasia had not moved. The camera hung against her ribs." },
    { t: 'p', text: "“And that one was not for anybody.” Her hand came up off the rail and pointed past him, at the wall and the room behind it. “I watched you. That was not for Reid. You liked her.”" },
    { t: 'p', text: "The name went out over the yard with the rest. Nobody on the porch moved." },
    { t: 'p', text: "“She came over to me,” he said. He kept it low." },
    { t: 'p', text: "“They do. That is what I am telling you. They come across rooms. It is not a thing that you arrange. I had thought that it was, and I was a great deal happier.” She took a breath that he could hear. “She walked up to you and your face was glad. I know that face.”" },
    { t: 'p', text: "She was right. A girl had crossed a room and told him what was wrong with how he stood. There had not been a Zeta in the house. He had not thought of Reid once. He had not thought of anything. He had been enjoying himself." },
    { t: 'p', text: "“I did,” he said." },
    { t: 'p', text: "She took that in the face. She had asked for it, and he saw it land all the same." },
    { t: 'p', text: "“Thank you,” she said. “That is the first thing anybody has said to me all week that was not arranged for my comfort.”" },
    { t: 'p', text: "It was not the argument he had got ready for. All week he had been ready to be asked about a front door on Third Street, and to have nothing to say for himself. She had not come out here about a door. She had come out about arithmetic, and about herself." },
    { t: 'p', text: "She looked at him. Her chin was up. Whatever she had come out here to keep from saying, she had got to the edge of it, and he watched her go over." },
    { t: 'p', text: "“I’m not entitled to an opinion and I have one.”" },
    { t: 'p', text: "That was three. He had heard her drop a letter on purpose perhaps twice in a year, when she was quoting somebody. These were not on purpose. He heard this one as he would have heard a plate break in the next room." },
    { t: 'p', text: "She did not ask him to stop. She did not ask him for anything. She had told him how much there was of it, and that she had no right to mind, and that she minded. She stood there breathing, with nothing more to add to it." },
    { t: 'choice', id: 's6e03c10_reply', style: 'dialogue', prompt: "“I’m not entitled to an opinion and I have one.” The whole side yard heard it.", options: [
      { tag: 'Grant it', text: "“You’re entitled.”",
        fx: { flag: { s6FightReply: 'entitled' }, log: "Fri Sep 17. On the side porch she said she had no right to an opinion and had one. I told her she was entitled." },
        blocks: [
          { t: 'p', text: "“You’re entitled,” he said." },
          { t: 'p', text: "“I am not. That is the arrangement. I made half of it.”" },
          { t: 'p', text: "“You’re entitled anyway.”" },
          { t: 'p', text: "She looked at him as if he had handed her something that she had no place to put down." }
        ] },
      { tag: 'Truth', text: "“I don’t know how to turn it down.”",
        fx: { flag: { s6FightReply: 'loud' }, log: "Fri Sep 17. On the side porch she said she had no right to an opinion and had one. I said I didn’t know how to turn it down." },
        blocks: [
          { t: 'p', text: "“I don’t know how to turn it down,” he said." },
          { t: 'p', text: "“No,” she said. “You do not. You are very good at it.”" },
          { t: 'p', text: "She had not raised her voice for that. It was the cruelest thing she said on the porch, and she said it quietly, and nobody by the bin could have heard it. He heard it." }
        ] },
      { tag: 'Stand', text: "Say nothing. Do not leave.",
        fx: { flag: { s6FightReply: 'stand' }, log: "Fri Sep 17. On the side porch she said she had no right to an opinion and had one. I said nothing, and I stayed." },
        blocks: [
          { t: 'p', text: "He said nothing. He did not go. He stood on the boards with his hands at his sides and let her look at him." },
          { t: 'p', text: "She looked at him not going." },
          { t: 'p', text: "“Do not stand there being decent at me,” she said." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6FirstRaised: true } } },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'p', text: "She stopped. Nothing had been settled, and she had run out of what she was willing to say in front of a recycling bin. He saw her arrive at the end of it. She was breathing as she had breathed on the rail bed, and for the opposite reason." },
    { t: 'p', text: "Then it was quiet. The bass went on in the wall. A moth hit the bulb." },
    { t: 'p', text: "On the bottom step Rhett put his cigarette out against the wood. He did it slowly, and he did not look up. He had the face of a man who has been handed a second thing to keep in a drawer that was already shut." },
    { t: 'p', text: "Teo had stopped at the corner of the porch with the tray in both hands. He looked at the tray. Then he started again, on purpose. He carried it along the foot of the steps, past the two of them, toward the grill table." },
    { t: 'p', text: "“Cookies,” Teo said, to nobody." },
    { t: 'p', text: "It was a kindness, and it was the only one that anybody there knew how to do." },
    { t: 'p', text: "Keegan Wendt looked at his shoes. Jalen Mayfield looked at everything. He looked at Caroline, and at Wes, and at Rhett’s cigarette, and at Kasia in the door. That was how he had learned the names." },
    { t: 'p', text: "Kasia stood in the doorway with one hand on the frame. She did not raise the camera." },
    { t: 'p', text: "Caroline heard herself. He watched it reach her. She looked at Rhett, and at the freshmen, and at Teo’s back, and at Kasia. There were five of them. Her face shut. It shut by stages, as a house is shut for the winter, one room and then the next, until there was only the front of it." },
    { t: 'p', text: "“Excuse me,” she said." },
    { t: 'p', text: "She said it to the porch at large, in her ordinary voice. She went down the steps past Rhett, who moved his knees. She did not go toward the street. She went along the side of the house the way Teo had come, into the dark by the kitchen door." },
    { t: 'p', text: "Nobody on the porch spoke. Inside, the song ended and another began, and thirty people shouted the first line of it. Teo set his tray down on the grill table with a small tin noise. He stayed out there with his back to the house, and moved the cookies about." },
    { t: 'p', text: "Wes counted. He was the risk manager, and he could not help it. There had been five people in earshot. Two of them were freshmen who owed the house nothing. One of them had a camera, and lived across the hall from her." },
    { t: 'p', text: "“Brother Kincaid,” Rhett said, from the step. He said it gently." },
    { t: 'p', text: "“Don’t.”" },
    { t: 'p', text: "He went in. Kasia stood aside for him in the doorway. She looked at him as he went by, and he did not stay to find out what was in it. He went through the kitchen, past the trays and the stacked cups. Somebody at the sink said, “Kincaid, we’re out of cups,” and he said, “Basement,” and did not stop. He went on toward the back hall." }
  ],
  next: 'green_door'
});
