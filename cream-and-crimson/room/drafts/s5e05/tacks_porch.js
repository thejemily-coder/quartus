// S5E05 tacks_porch — TIER-1 (Tack's hard truth) — cap 2,300. Sat Jul 10, 2010, 7:40-10:30 PM CDT. Tack's second-floor porch, Clarksville.
// Kaylee went back to her mother's at five (clarksville); she is not in this scene.
// c4 s5e05c4_key FIRST (lace | door | offer) -> s5e5Key. REAL canon s4e12Key = keep: the brass padlock key is on the old black bootlace ROUND
//   WES'S NECK, under his shirt (S4E12, S5E01); Tack sees the lace at his collar. In every option Tack will not take it back:
//   "Ain't mine. I graduated. It's whoever's sittin' in that chair in September." Wes opened the bunker himself on May 8 (S5E01: binder,
//   flashlight, first-aid kit, the lamp), so the 'door' option says "Nobody's opened it but me."
// THE HARD TRUTH (fixed, every option; HER NAME IS NEVER SAID; no Reid; no advice to leave or stay):
//   "You been lettin' that girl decide your whole life and you ain't asked her one question about it. You call that waitin'. A man who don't
//    ask ain't patient. He's just lettin' her carry it by herself and callin' it manners."
// c3 * s5e05c3_truth (ask | carry | quiet) -> s5TackTruth, each with Tack's own closing sentence (heard again in S6):
//   ask: "Start with a small one. See if the roof comes off. It won't." / carry: "You ain't carryin' half. You're standin' next to it bein'
//   polite." / quiet: "Quiet's fine. Quiet ain't the same as asked."
// Register: tack.bond >= 20 on every path: he sat down to say it. tack.bond +1 fixed (guarded at cap 30).
// The ritual, bent: "Watch." ... "On." ("Watch check." is not said; no "Good.").
// Nine Sunday reports, May 9 - Jul 4 (count checked). What Tack has from them: Chicago, Chicago, a roof, a pie.
// NEVER: Caroline's name; Reid's name; "Not yet."; "Watch check." verbatim; what to ask.
// SEAM -> high_water / state_line (F1-F3): at the screen door Tack sets the terms of the next reports: "Whatever she says back, you keep.
//   That's hers. All I want off you is did you put a sign down." So on Sun Jul 25 Wes reports only what HE did (told her what Tack said;
//   promised to ask in Bloomington), never her reply ("In Bloomington." stays hers), and Tack's "That'll do." answers the sign.
// Flags: s5TackTruth, s5e5Key.
PART('tacks_porch', {
  title: "The Sign",
  location: "Clarksville, Tennessee · Tack’s porch, second floor",
  time: 'Sat Jul 10, 2010 · 7:40 PM CDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The porch was a slab of concrete six feet by ten with an iron rail, and it held two lawn chairs, a citronella candle in a galvanized bucket, and a coffee can for the hulls. It looked out on the lot. Beyond the lot was the back of a tire store, and beyond that the sky over the post, going the color of a peach pit." },
    { t: 'p', text: "They ate out there off their knees: pork chops and fried potatoes out of his mamaw’s pan, which had come down from Pikeville on the seat of the truck with a belt across it. Tack ate all of his. He set the plate on the concrete by his chair with the fork squared across it." },
    { t: 'p', text: "He had not said ten words since five o’clock. He had gone in and washed his face, and come out and cooked, and the only sound in the apartment had been the fat. Wes had let him alone. There was a small bed in there with a moon beside it, and it would be empty until the next time, and a man was entitled to some time to get used to that again every week." },
    { t: 'p', text: "Wes got up to take the plates in." },
    { t: 'p', text: "“Leave ’em. Sit down, Catcher.”" },
    { t: 'p', text: "He sat. Tack was sitting too, and he noticed that. In a year Tack had said nearly everything he had to say from a doorway, or a back wall, or the top of a set of stairs on his way down them. He had driven four hours forty to hear something and the man had taken a chair for it." },
    { t: 'p', text: "Tack did not start. He was looking at Wes’s collar, where a black line went down inside the shirt." },
    { t: 'p', text: "“That lace is gettin’ wore,” he said." },
    { t: 'choice', id: 's5e05c4_key', style: 'action', prompt: "*The key lay where it had lain since February, against his breastbone, warm.*", options: [
      { tag: 'Show him', text: "Draw it out. It’s still on.",
        fx: { flag: { s5e5Key: 'lace' }, log: "Sat Jul 10, Tack's porch. He saw the lace. I showed him the key was still on it." },
        blocks: [
          { t: 'p', text: "Wes put two fingers inside his collar and drew the lace out. The brass key turned on the end of it and caught the last of the light." },
          { t: 'p', text: "Tack looked at it as he would have looked at a man he had served with, across a parking lot: long enough to be sure. He did not put out his hand." }
        ] },
      { tag: 'The door', text: "“Nobody’s opened it but me.”",
        fx: { flag: { s5e5Key: 'door' }, log: "Sat Jul 10, Tack's porch. He saw the lace. I told him nobody had opened that door but me." },
        blocks: [
          { t: 'p', text: "“Nobody’s opened it but me,” Wes said. “The binder’s on your desk. The lamp works. There’s a bag of seeds on the shelf, and I haven’t touched it.”" },
          { t: 'p', text: "“Them’s yours. I left ’em square so you’d know it was on purpose.” Tack’s eyes stayed on the collar. He did not put out his hand." }
        ] },
      { tag: 'Offer it', text: "Lift it over your head and hold it out to him.",
        fx: { flag: { s5e5Key: 'offer' }, log: "Sat Jul 10, Tack's porch. He saw the lace. I took it off and held the key out to him. He wouldn't take it." },
        blocks: [
          { t: 'p', text: "Wes lifted the lace off over his head and held it out across the space between the chairs, with the key swinging." },
          { t: 'p', text: "Tack let it swing. He looked at it and then at Wes, and he kept both hands exactly where they were, on his knees. After a moment Wes put it back on." }
        ] }
    ] },
    { t: 'p', text: "“Ain’t mine,” Tack said. “I graduated. It’s whoever’s sittin’ in that chair in September.”" },
    { t: 'p', text: "“That’s me.”" },
    { t: 'p', text: "“Then it’s on the right neck.” He took a seed out of his shirt pocket and looked at it. “Who knows what it’s for?”" },
    { t: 'p', text: "“Nobody who’s asked.”" },
    { t: 'p', text: "“Huh.” It was the good one. He cracked the seed and sent the hull into the can, and then he sat forward with his forearms on his knees, and Wes understood that the key had been the stretching and that this was the inning." },
    { t: 'p', text: "“You know what a battery is.”" },
    { t: 'p', text: "“Pitcher and catcher.”" },
    { t: 'p', text: "“Pitcher and catcher. Now say you got a pitcher shakes off every sign. Fastball, no. Curve, no. Change, no. Shakes ’em all, every count, all night.” He shook his own head slowly, three times, like a man on a mound. “What’s the catcher do, after a while?”" },
    { t: 'p', text: "“Quits putting them down.”" },
    { t: 'p', text: "“Quits puttin’ ’em down. Just sets up and takes what comes. And from the seats it looks fine. Ball gets throwed, ball gets caught. Folks clap.” The lot lights came on below them, one and then the row. “But that ain’t a battery no more, Catcher. That’s two men standin’ sixty feet apart.”" },
    { t: 'p', text: "Wes had caught since Little League. He knew what that looked like from behind the mask: a man going through the motions of a position, with all the work in it gone up the hill to somebody else." },
    { t: 'p', text: "“She doesn’t shake me off,” Wes said." },
    { t: 'p', text: "“No. She don’t. You know how come?” Tack let him get there by himself, and went on when he had. “I took your report nine Sundays. I can count to nine. Chicago. Then Chicago. Then a roof, and a pie. And every Sunday you tell me straight, like I asked you to, and I say huh.” He turned his cap a quarter inch on his head. “You tell me everything she done. Where she stood and what she said and what she had on. You ain’t once told me a thing you asked her for.”" },
    { t: 'p', text: "A screen door banged somewhere along the row. Wes was going back through nine Sundays, and it was not taking long." },
    { t: 'p', text: "“There’s things I can’t ask her,” he said." },
    { t: 'p', text: "“There’s *one* thing you can’t ask her. I know what it is. I ain’t a fool, I seen who walks her home.” Tack held up the one finger and then put it away. “And you let that one stand in front of all the rest of ’em, like a big fella in a doorway. Where’s she want to be in a year. What’s she scared of. Does she want you to quit callin’ or call more. What’s it cost her. You don’t know one of them. You never put it to her. You figured if the big one’s off the table then the table’s empty.”" },
    { t: 'p', text: "“I figured it was hers to say.”" },
    { t: 'p', text: "“It is. That’s how come you ask.” He was not angry, and he did not hurry. “And don’t hear me runnin’ her down. I ain’t. She’s doin’ what anybody does when nobody’s callin’ the game. She’s throwin’ what she’s got.”" },
    { t: 'p', text: "Tack said it sitting down, in the voice he had used on a fuel dock in May, and it came across the six feet of concrete as quietly as a hand on the back of a head." },
    { t: 'p', text: "“You been lettin’ that girl decide your whole life and you ain’t asked her one question about it. You call that waitin’.” He looked at him. “A man who don’t ask ain’t patient. He’s just lettin’ her carry it by herself and callin’ it manners.”" },
    { t: 'p', text: "It went in at about the height of the key." },
    { t: 'p', text: "He had thought it was the one clean thing he was doing. All summer he had held it up to himself like a level: he asked for nothing. He drove when the planner said drive. He picked up at ten to twelve. He took what there was, and he never once put her in the position of having to tell him no, and he had believed that this was what a decent man did with a thing he could not have yet. He had not looked at it from her side of the sixty feet. From there it was a girl throwing every pitch of the game by herself, to a man crouched behind a plate with his glove up and his other hand closed." },
    { t: 'p', text: "“I ain’t guessin’,” Tack said. “I’m tellin’ you from inside of it. I didn’t ask Brandi one thing for a year. Not where she wanted to live. Not did she want me home or just want the check. Not what she needed that didn’t come in an envelope. I called that givin’ her room.” He cracked a seed and did not eat it. “And she filled the room with somebody who asked. He’s all right. He asks her how the day went and then he stands there for the answer. That’s all he does. I could’ve done that. I had a whole year where it was free.”" },
    { t: 'p', text: "“Did you ever?” Wes said. “After.”" },
    { t: 'p', text: "“May. When I come down. I stood in her kitchen with my hat in my hand and I asked her what she needed off of me, and I shut up.” He looked at the corner where the Cavalier had gone. “She said, be on time. That’s all. So I’m on time. It ain’t much of a love story, Catcher. But it’s the first thing that woman ever told me I could get right, and she’d have told me four years ago if I’d put the question.”" },
    { t: 'choice', id: 's5e05c3_truth', style: 'dialogue', prompt: "*Tack had put the sign down. It was the first one anybody had put down in front of him all summer.*", options: [
      { tag: 'Ask', text: "“What would I even ask her?”",
        fx: { flag: { s5TackTruth: 'ask' }, log: "Sat Jul 10, Tack's porch. He told me I'd let her decide my whole life without asking her one question. I said, what would I even ask her? He said to start with a small one." },
        blocks: [
          { t: 'p', text: "“What would I even ask her?” Wes said. It came out younger than he liked. “Everything I’d ask, I already know what she can say back. She’s told me what she can say.”" },
          { t: 'p', text: "“She told you what she can *answer.* That ain’t what I said.” Tack sat back, and the chair took it. He was nearly gentle. “Start with a small one. See if the roof comes off. It won’t.”" }
        ] },
      { tag: 'Push back', text: "“I’m carrying my half.”",
        fx: { flag: { s5TackTruth: 'carry' }, log: "Sat Jul 10, Tack's porch. He told me I'd let her decide my whole life without asking her one question. I said I was carrying my half. He said I was standing next to it being polite." },
        blocks: [
          { t: 'p', text: "“I’m carrying my half,” Wes said. He heard the heat in it. “I drive up there. I’m on that phone every night she can get to one. I don’t push her, I don’t make it harder than it is. That isn’t nothing, Tack.”" },
          { t: 'p', text: "“I never said nothin’. I said half.” Tack did not raise his voice to meet him. He had never needed to. “You ain’t carryin’ half. You’re standin’ next to it bein’ polite.”" }
        ] },
      { tag: 'Sit in it', text: "Say nothing. Sit in it.",
        fx: { flag: { s5TackTruth: 'quiet' }, log: "Sat Jul 10, Tack's porch. He told me I'd let her decide my whole life without asking her one question. I didn't say anything. He said quiet wasn't the same as asked." },
        blocks: [
          { t: 'p', text: "Wes did not say anything. He looked at the lot, where a moth was working the nearest light, and he let the thing sit on him at its full weight. Tack let him. He was the one man Wes knew who could leave a silence alone without leaning on it." },
          { t: 'p', text: "It went on for some time. Then Tack nodded, at the moth, as if it had made a fair point. “Quiet’s fine. Quiet ain’t the same as asked.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "The candle had got going in its bucket. Tack reached down and moved it an inch with one finger, away from Wes’s boot." },
    { t: 'p', text: "“And don’t go lookin’ at me for what,” he said. “What you ask her, that ain’t mine. I ain’t in that. I’m the catcher’s catcher. I just put the sign down.” He showed him one finger against the inside of his thigh, low, where nobody in the seats could have seen it, and took it away. “You can shake it off. That’s allowed. Least I’ll know you seen it.”" },
    { t: 'p', text: "“You’re not telling me what to do about her.”" },
    { t: 'p', text: "“I ain’t got a vote. Go after it, leave it lay, that’s between you and the Lord and her. I’d eat at your weddin’ and I’d help you move. I’m tellin’ you one thing. Whichever it is, it ought to be a thing the two of you decided. Right now it’s a thing she decides and you find out.”" },
    { t: 'p', text: "“I saw it,” Wes said." },
    { t: 'p', text: "“I know you did. I watched it land.” He picked up both plates himself. “That’s what I had. It don’t go on a phone ’cause on a phone you’d have said *okay,* and I’d have had to drive up there.”" },
    { t: 'p', text: "He stopped at the screen door with the plates, and spoke to the mesh. “Sundays don’t change. You report like always. Whatever she says back, you keep. That’s hers. All I want off you is did you put a sign down.”" },
    { t: 'card', kind: 'time', text: "10:30 PM" },
    { t: 'p', text: "They sat on after the dishes with the light off behind them. It was still eighty-five degrees. Tack talked about grade stakes for a while, and about a foreman who could not read his own topo, and Wes told him about Garland and the column cages, and neither of them went back to it. It had been said out loud on a porch. That was where Tack kept things." },
    { t: 'p', text: "A helicopter came over from the post, low, with no hurry in it, so close that the rail hummed under Wes’s hand. Tack followed it across the whole sky with his chin, the way he had watched a white car to a corner. When it was gone he did not look round." },
    { t: 'p', text: "“Watch.”" },
    { t: 'p', text: "There was a beat in which the other word did not come. He had asked it for the last time in a house in May, and this was not that house. Wes turned his wrist to the lot light. The Hamilton said half past eleven. Nobody had told it about Tennessee." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Tack nodded once at the tire store. “You got the cot,” he said. “I got the floor. Don’t start. Me and that floor go back.”" },
    { t: 'p', text: "The cot was as hard as it had been in a basement. Wes lay on it with his hands behind his head and the key on his chest, and listened to a man breathe like a soldier on a kitchen floor, and tried to think of a small one. He had a summer of things he had noticed about her. He could have filled a ledger with them: how she said a number, what her voice did at ten to twelve when the day had been bad, the half second before she agreed to anything. He went through all of it, twice. There was not a question mark in it anywhere." }
  ],
  next: 'sunday_catcher'
});
