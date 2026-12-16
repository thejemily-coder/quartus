// S6E04 side_door — "The Side Door" — TIER-1 ★ (DECISIONS S6E04-4, S6E04-10, Q11). Group B. sc 11, target 2,100.
// Thu Sep 23, 2010, 2:15 to 2:44 PM. Kappa Rho, the side porch. Kasia; Bernie passing ("huh.").
// c9 s6e04c9_kasia (plain | dry | low) -> s6KasiaTalk. The CONTENT of his reply is the user's and is the same in all three; never a denial.
// Fixed on every path: wes.exposure +1 (< 40); kasia.guard SET 6; s6KasiaKept true (he does not tell Caroline; his reason is on the page).
// Threat VERBATIM: "If you hurt her, I will end you. Not a figure of speech." + "And if somebody hurts you, I'm not going to be the one who's sorry. I'm telling you where I stand."
// KNOWLEDGE FIX vs the sheet: the Sep 17 fight was on the LAMBDA NU side porch and Kasia stood in its screen doorway (s6e03 side_porch);
//   she then saw Caroline come back into the Lambda Nu front room alone (two_minutes). Her inventory says so. Rhett's Places post was a
//   check-in "with Wes Kincaid" at "the Desk's porch"; her inventory says that, not "the two of you".
// NEVER: a denial; Wes naming what it is; Kasia softening, smiling or liking him; Kasia naming Reid; the Monday kiss; Wes telling Caroline.
PART('side_door', {
  title: "The Side Door",
  location: "Kappa Rho · North Jordan Avenue, the side porch",
  time: 'Thu Sep 23, 2010 · 2:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The planner had spent the night on his desk, shut, in a manila envelope, the nine-by-twelve kind with a brass clasp. He had put it in there on Wednesday, so that the thing he carried up Jordan Avenue on Thursday would be an envelope." },
    { t: 'p', text: "Kappa Rho in daylight was brick and white trim and a bed of zinnias that somebody watered on a schedule. The side door was on the driveway side, up three steps, on a porch with an iron rail, a hose reel and a mat with nothing written on it. It was a warm afternoon. The locusts were going in the maple over the drive." },
    { t: 'p', text: "She had said after two. It was a quarter past. He rang, and somewhere inside a vacuum cleaner shut off." },
    { t: 'p', text: "Kasia opened the door." },
    { t: 'p', text: "She had on the Docs and a black T-shirt with the sleeves cut off. The ring was down. Her right hand was blue-black to the wrist, in the even stain a brayer leaves, and there was a Band-Aid on the thumb. She had been printing, and somebody else’s doorbell had brought her down two flights from it." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Delivery.” He held out the envelope. “She’s at the paper. She said the side door.”" },
    { t: 'p', text: "Kasia took it with the clean hand. She bent the clasp up and looked in. She looked long enough to see brown leather and a green ribbon and to know whose they were. Then she bent the clasp down again, and stepped out onto the porch, and pulled the door to behind her until the latch caught." },
    { t: 'p', text: "He had known for six days that this was coming. It had been coming since a staircase. He had not thought it would come at a quarter past two on a Thursday, in the sun, with locusts." },
    { t: 'p', text: "She put her back against the door and held the envelope flat to her chest with her arms crossed over it. She did not raise her voice. She did not make it an accusation either. She read it to him as an inventory, like a person going down a shelf." },
    { t: 'p', text: "“Lollapalooza. Both days. You walked her across Grant Park by the hand. Rhett put you on the internet, on a porch that he said belonged to the Desk. I asked what the Desk was, and you told me it was a chair.”" },
    { t: 'p', text: "She waited a second, in case he wanted to say it was a chair again. He did not." },
    { t: 'p', text: "“A week ago Monday she told a table what you carry. Friday I stood in a doorway at your house and I heard all of it. Then she came back into that front room by herself with her face done up like a parcel. Then you looked at me.”" },
    { t: 'p', text: "That was the list. There was one more thing on it, from this Monday, at the foot of his own stairs, and he had seen her take it down. She left it on the shelf." },
    { t: 'p', text: "“I have told nobody,” Kasia said. “I don’t know what this is and I don’t want to.”" },
    { t: 'p', text: "She shifted the envelope higher against her chest." },
    { t: 'p', text: "“If you hurt her, I will end you. Not a figure of speech.”" },
    { t: 'p', text: "She said it in the voice she had used for the rest of the list. It was one more item, and it was at the bottom because it was the total." },
    { t: 'p', text: "She had not asked him anything. He noticed that. She had said the thing, the way she had always said the thing, and now she stood behind it and waited to see what he was going to do." },
    { t: 'p', text: "He looked at her." },
    { t: 'p', text: "He had answers. He had used one of them on her already, in public, on a Friday in August, and she had put a blue thumb under it inside a minute and had not believed it for the length of the minute. He had *she’s my friend*, which was true, and which he had been giving to people since summer the way a man hands out a card. He could ask her what she thought she had seen." },
    { t: 'p', text: "Every one of those was for somebody who had a piece. Kasia had been in the park both days. She had been in the doorway, and four steps up the stairs. She had every piece a person could have without being one of the two of them. She had carried the lot for seven weeks and had not spent a cent of it." },
    { t: 'p', text: "There was no use pretending to her. He found, looking at the ink on her wrist, that it would also be an insult, and that he did not want to insult her. They had eaten at the same table every Wednesday for most of a year. She had once saluted him across a ballroom." },
    { t: 'p', text: "His shoulders came down." },
    { t: 'p', text: "He had not known that they were up. He thought now that they had been up since some time in August. They came down about an inch, all at once, the way his arms had come down in July when Beto got a brace nailed to a wall and told him he could let go of it. Kasia saw it. Her eyes went to his shoulders and came back to his face." },
    { t: 'choice', id: 's6e04c9_kasia', style: 'dialogue', prompt: "Kasia, with her back against the door. She has every piece. She has asked you nothing.", options: [
      { tag: 'Plain', text: "“I’m pretty sure she’s not the one in danger of getting hurt here. But regardless. That’s the last thing I’d ever want.”",
        fx: { flag: { s6KasiaTalk: 'plain' }, log: "Thu Sep 23. On the Kappa Rho side porch Kasia told me what she had seen. I did not pretend. I told her plainly that Caroline was not the one likely to get hurt, and that it was the last thing I would ever want." },
        blocks: [
          { t: 'p', text: "“I’m pretty sure she’s not the one in danger of getting hurt here,” he said. “But regardless. That’s the last thing I’d ever want.”" },
          { t: 'p', text: "It came out level. He heard it as he said it. It was the first true thing about Caroline that he had said out loud to anybody on this street." },
          { t: 'p', text: "Kasia looked at him for a long time. A car went by on Jordan with its windows down and a song coming out of it, and she looked at him through the whole of that." },
          { t: 'p', text: "“Right,” she said. “You actually think that.”" },
          { t: 'p', text: "“I do.”" },
          { t: 'p', text: "“That’s worse.” She said it without any heat. “I believe you.”" }
        ] },
      { tag: 'Dry', text: "“I’d say you’ve got the wrong one of us down as the casualty. But regardless: it’s the last thing I’d ever want.”",
        fx: { flag: { s6KasiaTalk: 'dry' }, log: "Thu Sep 23. On the Kappa Rho side porch Kasia told me what she had seen. I did not pretend. I told her, dryly, that she had the wrong one of us down as the casualty, and that hurting Caroline was the last thing I would ever want." },
        blocks: [
          { t: 'p', text: "“I’d say you’ve got the wrong one of us down as the casualty,” he said. “But regardless: it’s the last thing I’d ever want.”" },
          { t: 'p', text: "He had put a little air under the first half, out of habit. He had put none under the second." },
          { t: 'p', text: "“Don’t be clever on this porch,” Kasia said." },
          { t: 'p', text: "He took that. She watched him take it. The locusts filled in for a while." },
          { t: 'p', text: "“You meant it, though,” she said." },
          { t: 'p', text: "“Yeah.”" },
          { t: 'p', text: "“I could tell. That’s the only reason you’re still standing on it.”" }
        ] },
      { tag: 'Low', text: "To the porch rail: “She’s not the one who’s going to get hurt. I’m pretty sure of that. Doesn’t matter. It’s the last thing I’d want. Ever.”",
        fx: { flag: { s6KasiaTalk: 'low' }, log: "Thu Sep 23. On the Kappa Rho side porch Kasia told me what she had seen. I did not pretend. I said it low, to the rail: that Caroline was not the one who was going to get hurt, and that it was the last thing I would ever want." },
        blocks: [
          { t: 'p', text: "He found that he could not say it to her face. He said it to the porch rail, to a place where the black paint had blistered and somebody had picked at it." },
          { t: 'p', text: "“She’s not the one who’s going to get hurt. I’m pretty sure of that.” He heard how that sounded and went on past it. “Doesn’t matter. It’s the last thing I’d want. Ever.”" },
          { t: 'p', text: "Kasia did not answer. She did not move, either. She let the locusts have it, and she waited, and in the end he had to look up to find out what she was doing. She was looking straight at him. She had been the whole time." },
          { t: 'p', text: "“Say it to my face next time,” she said. “I heard it.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'p', text: "She did not ask him who was going to get hurt, in that case. He saw her come up to the question and walk round it." },
    { t: 'p', text: "“I’m not asking you what it is,” she said." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I’m not asking her, either. She’d tell me, I think, if I asked her right. Then I’d have it.” She looked down at the envelope. “I’m no good at having a thing and not saying it. I never was. So I’m not going to have it. I’m going to have a list, and a list is only what I saw.”" },
    { t: 'p', text: "“Does she know you’ve got the list?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Are you going to tell her?”" },
    { t: 'p', text: "“That’s up to you. Not what you say. What you do.” She took one hand off the envelope and pointed it at him, the blue one, with the Band-Aid on the thumb. “She came down those stairs Saturday morning and ate a whole breakfast. She has been in a good mood since Sunday night that she thinks nobody can see. I have known her since rush, and I have seen that about three times. I know where it’s coming from. I’m not going to be the reason it stops.”" },
    { t: 'p', text: "He did not say anything. There was nothing in that for him to add to, and a good deal in it that he wanted to keep." },
    { t: 'p', text: "“Don’t thank me,” Kasia said." },
    { t: 'p', text: "“I wasn’t going to.”" },
    { t: 'p', text: "“You were.” He had been. “It isn’t for you. I sit next to Bernie at every meal in this house. Bernie tells me what she is having for lunch while she is eating it. You try not saying a thing to Bernie for seven weeks.”" },
    { t: 'p', text: "“I’ve got a house full of them.”" },
    { t: 'p', text: "“Then you know what it costs.” She did not make that sound like anything they had in common. She made it sound like a bill that she was showing him, so that he would have seen the amount." },
    { t: 'p', text: "From the sidewalk the porch was in plain sight. A girl went by on Jordan with a backpack and earphones and did not look up the drive. Wes watched her out of sight anyway. Kasia watched him do it." },
    { t: 'p', text: "“So,” Kasia said. She put the hand back. “What I said stands. All of it.”" },
    { t: 'p', text: "“Okay,” Wes said." },
    { t: 'p', text: "She looked at him a moment longer, to see whether he would dress it up. Then she turned round and opened the door, and stopped with her hand on the edge of it, and spoke over her shoulder." },
    { t: 'p', text: "“And if somebody hurts you, I’m not going to be the one who’s sorry. I’m telling you where I stand.”" },
    { t: 'p', text: "It was not kind. It was not meant to be. It was a line drawn on a floor, with her on one side of it and a good deal of room on the other, and she had told him which side he could stand on if he behaved." },
    { t: 'p', text: "There were feet on the porch steps behind him." },
    { t: 'p', text: "Bernie Travers came up them in the Forest Park hoodie with a laundry basket on her hip, folded, full, and still warm from somewhere. She got to the top step and stopped. She looked at Kasia, in the open door. She looked at Wes. She looked at the manila envelope against Kasia’s chest." },
    { t: 'p', text: "“Huh,” Bernie said." },
    { t: 'p', text: "It was a small one. She did not put a question on the end of it. She shifted the basket to the other hip, said “Hey, Wes,” in the voice of a girl who has towels to put away, and went past the two of them into the house." },
    { t: 'p', text: "Kasia watched her go down the hall." },
    { t: 'p', text: "“She says that about the weather,” Kasia said." },
    { t: 'p', text: "She went in after her. The door shut. He heard the latch catch, and after a moment, a long way inside, the vacuum cleaner started up again." },
    { t: 'set', fx: { setStat: { 'kasia.guard': 6 }, flag: { s6KasiaKept: true } } },
    { t: 'p', text: "He went down the steps and down the drive to the sidewalk with his hands empty." },
    { t: 'p', text: "He was not going to tell Caroline. He knew it before he got to the hedge. He made himself look at why, because, women’s names aside, it was the first thing he had decided to keep from her since the gate." },
    { t: 'p', text: "Part of it was relief, and he had not had any since August. For seven weeks there had been two people in this, and every true word of it had been said in a car, or a closet, or on a telephone after midnight. Now a third person had stood on a porch in daylight and read him the whole list. She had had it for a month and a half. Nothing had fallen down." },
    { t: 'p', text: "The rest of it was that it was an opening. Kasia lived in Caroline’s house and ate at Caroline’s table. For the first time one person in Caroline’s circle knew, and had said so to his face, and he had not had to lie to her. It might lead somewhere. It might be the first door in the whole thing that opened from the other side. And if he told Caroline, she would count. She would start with Kasia and go on to whoever sat next to Kasia, and she would be careful by supper. He had had her back from angry for four days." },
    { t: 'p', text: "He would rather ask her a different question. He had most of it by the time he reached his own front steps." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "delivered. side door.", time: 'Thu 2:44 PM' },
      { from: 'CORRECTIONS DESK', text: "Thank you. Tonight, your library, half past eight. Leave the door open.", time: 'Thu 3:10 PM' }
    ] },
    { t: 'p', text: "He read it on the third-floor landing. He went down and found a doorstop." }
  ],
  next: 'door_open'
});
