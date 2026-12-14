// S6E03 coat — "Her Coat" — TIER-1. Group E. sc 20, target 1,700.
// Fri Sep 17, 2010, 9:30 – 11:20 PM. Phi Lambda Nu, a rush-month party. Wes SOBER (Coke; risk manager; clicker; wristbands; the key on its
//   bootlace under his shirt). He drives north at 12:30 AM for Walt's Saturday (E4); he says so to Drew, ONCE, to explain the Coke.
// Reid is on the road to Bowling Green (IU at WKU Sat; S6E03-12). Caroline comes with Kasia (silver camera) and Bernie (cookies, per where_i_am).
// Aisha Bellamy: 20, junior, IUPUI transfer, kinesiology, student athletic trainer (football sideline). Picks HIM. Fixed line once.
//   Not cover: no Zeta within a block; he does not think of Reid. He likes her; the page says so.
// Fixed phrase (Wes's narration, once): she looks at him as if he had taken her coat. Not echoed in 21.
// m12 s6e03m12_owen (answer | later) -> s6e3OwenStair; owen.trust +1 on answer (< 30).
// c8 s6e03c8_leave (sorry | second | gone) -> s6Aisha. Fixed: wes.rep +1 (< 30; the row's line said aloud), caroline.jealous +1 (< 40).
// Bits: Jalen knows every guest's house (seed for sc 21); Kasia sees Caroline see. No Lincoln "Counsel"/"Quite." here (assigned elsewhere).
// NEVER: Wes drinking; Aisha as cover or a fool; Reid, Piper, Hannah present; Dani on the page (she arrives at eleven; sc 23); any fight line.
PART('coat', {
  title: "Her Coat",
  location: "Phi Lambda Nu · North Jordan Avenue",
  time: 'Fri Sep 17, 2010 · 9:30 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The risk manager of Phi Lambda Nu stood at the top of his own front steps with a steel clicker in his right hand, a roll of orange wristbands on his left wrist like a bracelet, and a can of Coke on the rail. Under his shirt a brass key hung on a bootlace against his breastbone. It was half past nine. The clicker said forty-four." },
    { t: 'p', text: "It was a rush-month party, which meant the national office had a document about it and Colin’s binder had a tab. Over twenty-one, you got a band and the basement. Under twenty-one, you got a red cup of pop and a brother who knew your name. The freshmen from rush had no bands and very good manners, and they held their cups of Sprite in both hands as if somebody might check them for prints." },
    { t: 'p', text: "Drew came out at a quarter to ten, looked at the clicker, looked at the can." },
    { t: 'p', text: "“I’m driving north at twelve-thirty,” Wes said. “Westfield. I’m on a roof at seven.”" },
    { t: 'p', text: "Drew nodded once, as at a line on a chore chart that had been filled in correctly, and went back in. That was the whole of the conversation, and it was the only time Wes explained himself all night." },
    { t: 'p', text: "Inside, somebody had put on the new Kings of Leon early, the one that had been on the radio since Monday, and the front room had sung along to the parts it knew, which were the loud parts. Then Rhett took the laptop back. Rhett had made a playlist and titled it in the house email, and he did not intend to have it overruled by a sophomore with an iPod. Two sophomores by the stereo were doing the trailer for *Easy A* at each other, both parts. *Easy A* had opened that afternoon, and *The Town* too. A third sophomore wanted to talk about *The Town* and was not allowed." },
    { t: 'p', text: "The rushees came in clumps. Nate Brueggemann ate one of Teo’s cookies, considered it, and said that his grandmother in Jasper would want to see the recipe, which from Nate was a medal. Keegan Wendt stood beside the stereo with the patience of a boy waiting to be told it was loud. Quentin Dunphy had found Lincoln by the bookcase in the first ten minutes, and the two of them were standing very straight and exchanging grade point averages." },
    { t: 'p', text: "“Mr. Dunphy asked me mine,” Lincoln reported, when Wes came past. “I asked him his. We are each disappointed in the other’s discretion. It has been a productive evening.”" },
    { t: 'p', text: "Isaiah and Simone came at half past nine and left at half past ten, as they had said they would. Isaiah drank water and stood with his back to a wall as if he were guarding it. Simone talked to Teo for twenty minutes about the cookies. She had chemistry in her bag, and she touched the bag once at ten-twenty, which was the signal. Isaiah went." },
    { t: 'p', text: "Owen Renner found him on the back stair at ten to ten, where Wes had gone to look at the kitchen and count cups. Owen had his glasses in his hand and was cleaning them on his shirt, which was what he did instead of starting a sentence." },
    { t: 'p', text: "“Can you tell a house by its party?” he said." },
    { t: 'choice', id: 's6e03m12_owen', style: 'dialogue', prompt: "Owen, on the back stair, with his glasses off. “Can you tell a house by its party?”", options: [
      { tag: 'Answer', text: "“You can tell it by who’s sober, and why.”",
        fx: { flag: { s6e3OwenStair: 'answer' }, log: "Fri Sep 17. Owen asked on the back stair if you can tell a house by its party. I told him to look at who was sober." },
        blocks: [
          { t: 'p', text: "“You can tell it by who’s sober,” Wes said, “and why. Look at who’s not drinking at one. That’s who they’ve got.”" },
          { t: 'p', text: "Owen put his glasses on and looked at the can of Coke in Wes’s hand, and then at the clicker, and then at the kitchen, where Teo was rinsing a tray with his sleeves up." },
          { t: 'p', text: "“Huh,” he said. With Owen that meant yes, mostly. He went back down the stair as if he had been given a figure to check." },
          { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] }
        ] },
      { tag: 'Later', text: "“Ask me when it’s over. You can’t see one from inside.”",
        fx: { flag: { s6e3OwenStair: 'later' }, log: "Fri Sep 17. Owen asked on the back stair if you can tell a house by its party. I told him to ask me when it was over." },
        blocks: [
          { t: 'p', text: "“Ask me when it’s over,” Wes said. “You can’t see one from inside it.”" },
          { t: 'p', text: "“Huh.” Owen put his glasses back on. “That’s either very wise or you don’t know.”" },
          { t: 'p', text: "“It’s both.”" },
          { t: 'p', text: "Owen took that down the stair with him, unconvinced and not unhappy." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "10:05 PM" },
    { t: 'p', text: "He saw them from the top step when they were still two houses up. Three girls on the sidewalk under the streetlights, walking down from the Kappa Rho end of Jordan. They had walked. Nobody had brought a car." },
    { t: 'p', text: "Jalen Mayfield was on the porch with a cup of pop. He watched them turn in at the walk. “Kappa Rho,” he said, quietly, to nobody. “Kappa Rho. Kappa Rho.” He had every brother’s name already. Now he was doing the guests." },
    { t: 'p', text: "Bernie came up the steps first, in the Forest Park hoodie with the sleeves pushed up. At the top she put both arms round the doorframe and leaned her cheek on it. “I was promised cookies,” she told the house. Kasia came after her in the Docs, with the silver camera on its strap at her wrist, and nodded to him the way a person nods to a man she has decided not to photograph." },
    { t: 'p', text: "Caroline came last. She had on the gray sweater and a dark skirt, and her watch. She stopped in front of him and held out her wrist for a band, as if she did not know the rules of his house better than he did. She was nineteen. He did not give her one." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "He clicked three times. She watched him do it." },
    { t: 'p', text: "Kasia went in and came back out with a red cup for her, from the kitchen. He was the risk manager. He did not ask what was in it. Later there was a second." },
    { t: 'p', text: "She sat down in the chair with *WHITLOCK’S* painted across its back. She sat in it as she sat in it on any Friday, with her ankles crossed and the cup on her knee, and she looked at the street. The Zeta house was dark across the way, notice on the door, its whole second floor gone to Kentucky with a cooler." },
    { t: 'p', text: "For ten minutes she was civil and exact. She asked how many he had clicked. He told her: ninety-one. She asked what the fire marshal allowed. He told her: a hundred and ten. She said that it seemed to her a very precise number for a thing like a party, and he said that it was the only precise thing about one. She almost smiled. Then she did not. She had been like this for a week in rooms with other people in them: perfectly pleasant, every word in its place, and something underneath that he could feel from a chair away, like heat off a road." },
    { t: 'p', text: "At a quarter past ten she stood up, gave him the empty chair, and went in." },
    { t: 'card', kind: 'time', text: "11:10 PM" },
    { t: 'p', text: "Rhett’s playlist came round to the Robyn song, the one about dancing by yourself in a corner while somebody else gets the boy, and a girl in the front room danced to it by herself. She did it well, and on purpose. She had cleared a yard of floor and did not seem to care whether anyone else used it. When it ended she walked straight across the room to the man with the clicker." },
    { t: 'p', text: "She was tall, with her hair pulled up and back off a long neck, a gray IU Athletics T-shirt under an open flannel, and white tape still round two fingers of her left hand. She looked at him from about eighteen inches." },
    { t: 'p', text: "“You’re cute,” she said. “Don’t ruin it by talking about yourself.”" },
    { t: 'p', text: "He laughed. It came out of him before he had decided anything." },
    { t: 'p', text: "Her name was Aisha. She was a junior. She had transferred from IUPUI in January and was in kinesiology, and she was a student athletic trainer, which meant she spent her Saturdays on the football sideline taping ankles and telling linebackers to drink water. The travel list for Bowling Green took the seniors. She had come tonight with a linebacker’s cousin, who had lost her in the first fifteen minutes and was somewhere in the basement being twenty-one." },
    { t: 'p', text: "She did not ask him one thing. She told him instead. She told him he stood like a catcher." },
    { t: 'p', text: "“I was one.”" },
    { t: 'p', text: "“I didn’t ask.” She put two fingers flat on his breastbone, over the key, and pushed, and he rocked back onto his heels. “See? All your weight back there. Knees locked. You stand like you’re waiting for somebody to throw you something. You’re going to have a back at thirty. I’ll see you in a clinic.”" },
    { t: 'p', text: "He liked her. It was very simple, and he had forgotten that it could be. She wanted a good night and nothing else from the world, and she had no stake in him or in anything he carried. She had crossed a room because she had felt like it. There was not a Zeta within a block of the house. He did not think about Reid once. He did not think about anything. He stood at his own front door with a Coke, sober, and he enjoyed himself." },
    { t: 'p', text: "He knew it while it was happening. It was a live wire, and they both felt it at once. She took the Coke out of his hand, drank from it, made a face, and gave it back." },
    { t: 'p', text: "Then he looked up." },
    { t: 'p', text: "Across the room, by the foot of the stairs, Caroline was looking at him. She had the second cup in her hand. She was not looking at Aisha. She was looking at him, steadily, without any expression that a stranger would have been able to name, and he knew it at once. She looked at him as if he had taken her coat." },
    { t: 'p', text: "Kasia stood beside her with the camera at her wrist. Kasia was not looking at him. She was looking at Caroline, and she saw Caroline see." },
    { t: 'p', text: "Rhett’s song ended. In the gap before the next one the room dropped, the way a room does, and a girl’s voice on the stairs behind them carried clear across it. It was a cheerful voice, talking to a friend." },
    { t: 'p', text: "“Oh, that’s him. That’s the Lambda who goes through girls. That’s four since August. She’d be five.”" },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'p', text: "The next song came on. Nobody else had heard it as anything but a sentence." },
    { t: 'p', text: "Caroline set her cup down on the newel post. She did it with great care, centering it, as if the post were somebody’s good table. Then she turned and went down the hall toward the side door. She did not hurry. The screen door swung shut behind her." },
    { t: 'p', text: "Aisha had gone on talking. She was telling him about catchers, how they never learned to stand up straight because for nine innings somebody was paying them not to, and she had got to the good part." },
    { t: 'p', text: "“—and the thing is, you could fix it in a month if you just—”" },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'choice', id: 's6e03c8_leave', style: 'action', prompt: "The screen door is still moving. Aisha is in the middle of a sentence.", options: [
      { tag: 'Sorry', text: "“Sorry.” And go.",
        fx: { flag: { s6Aisha: 'sorry' }, log: "Fri Sep 17. A girl named Aisha picked me at the party. I said sorry in the middle of her sentence and left." },
        blocks: [
          { t: 'p', text: "“Sorry,” he said." },
          { t: 'p', text: "He meant it, which did not help. He put the clicker in his pocket and went, and he did not hear how the sentence ended." }
        ] },
      { tag: 'One second', text: "“One second.” And go.",
        fx: { flag: { s6Aisha: 'second' }, log: "Fri Sep 17. A girl named Aisha picked me at the party. I told her one second, in the middle of her sentence, and left." },
        blocks: [
          { t: 'p', text: "“One second,” he said." },
          { t: 'p', text: "They both knew it was not going to be one. He put the clicker in his pocket and went." }
        ] },
      { tag: 'Go', text: "Say nothing. Go.",
        fx: { flag: { s6Aisha: 'gone' }, log: "Fri Sep 17. A girl named Aisha picked me at the party. I left in the middle of her sentence without a word." },
        blocks: [
          { t: 'p', text: "He did not say anything. He put the clicker in his pocket and went, with her sentence still open behind him." }
        ] }
    ] },
    { t: 'p', text: "Aisha stopped talking. She watched him cross the room. She watched which way he went, and she watched which door, and she stood there with her taped fingers round nothing and filed it." }
  ],
  next: 'side_porch'
});
