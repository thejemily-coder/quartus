// S4E10 cold_open — "Ten-Ten" — TIER-1 (Kelsey). Briscoe 4N-12; then the Education building steps, Rose Avenue.
// Mon Apr 19, 2010, 8:00–10:09 AM. Wes POV. WES GOES TO KELSEY (Q1, Q2 + ADDENDA 1–4, 9).
// m1 s4e10m1_wait (top step | low wall). c1 s4e10c1_first (nothing | dani | houses). c2 s4e10c2_tried (onme | saw; "Caroline tried
// to stop it too." greyed). His piece: houses not listening; she only said what she saw; stands by the wrong reading; "I love you"
// ONCE; never so much as kissed Caroline. Her full turn (fountain / Brown County / Indianapolis; her own sisters; NOT Dani's Sunday);
// she sat with Dani four hours. His first anger at her: a list, no contractions. She quotes THE LIE word for word; c3 s4e10c3_lie
// (silent | withyou | ride): no confession, no second lie. USER DIALOGUE (ADDENDUM 2) near-verbatim. c4 s4e10c4_shout (threw | after |
// both): he shouts ONCE; never physical; hand to the watch. Her eyes widen; "Yeah." / "That's what I thought." She does not thank the door.
// NEVER: the Buick; Lindsay; touch; "Calm down."; a second shout; Kelsey crying; "I believe you."; any detail of April 2008.
// Flags: kelseySteps, stepsLove, omittedCaroline, kelseyUsedLie, shoutedOnce, kelseyFinal, s4e10First, s4e10Case, s4e10Lie, s4e10Shout.
// Stats: kelsey.bond -3 (clamped), kelsey.after set 5, wes.temper +1, wes.exposure +1.
PART('cold_open', {
  title: "Ten-Ten",
  location: "Briscoe 4N-12 · the Education building, Rose Avenue",
  time: 'Mon Apr 19, 2010 · 8:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The alarm went at eight and he shut it off with the first note still in the air." },
    { t: 'p', text: "He had not been asleep. He had come down one flight of the north stair a little after two in the morning with two slips of paper in his pocket, and got into the top bunk in his clothes, and for six hours he had lain there with a sentence. *That it’s on you.* It was not his sentence. It had been said to him at a door on the fifth floor by a girl with her back turned, and she had been right to say it, and right about the rest." },
    { t: 'p', text: "Isaiah had been to the SRSC and back and gone again. His towel was on the closet door, damp. On the dresser, beside the navy blazer on its hanger and the black binder that had been Colin’s until yesterday, there was a strip of masking tape stuck to the wood with one word on it in marker. *eat.*" },
    { t: 'p', text: "His phone had a text on it that had been sitting there for three hours." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "66.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "66.", time: 'Mon 8:02 AM' }
    ] },
    { t: 'p', text: "He sent it back and looked at the two of them, one over the other. Sixty-six days. It felt like the only clean thing he was going to do today." },
    { t: 'p', text: "He did not go to Third Street. He thought about it in the shower, and it took about as long as the shower. There was a porch on Third Street with a swing on it, and eight days ago he had stood on the walk in front of that porch while nine girls watched her sister send him home, and half the row had watched him go. If he went up that walk again he would be saying it to a house. Dani had said *that house* and *nine o’clock*, and he did not think she had pictured nine girls on a porch; she had pictured a schedule. And Kelsey had a ten-ten on Mondays in the Education building on Rose Avenue. For ten weeks he had walked her to it from Teter with her bag on his shoulder. He knew which door." },
    { t: 'card', kind: 'location', text: "THE EDUCATION BUILDING · 9:42 AM" },
    { t: 'p', text: "It was warm. The trees along Rose had come into leaf in the week he had not been looking, a new wet green, and the building stood behind them in its long pale courses of stone with a wide flight of steps up to four glass doors. People went up and down past him with coffee. A girl was reading index cards as she climbed. Two boys were arguing about a bracket that had been dead for two weeks. Nobody looked at him twice. He was a tall boy in a clean shirt outside a building, on a Monday." },
    { t: 'choice', id: 's4e10m1_wait', style: 'action', prompt: "*Twenty-eight minutes early. Somewhere to stand.*", options: [
      { tag: 'In the open', text: "Wait on the top step, where she can see him from the corner.",
        fx: { log: "Mon Apr 19. Waited for Kelsey on the top step of her building, in plain sight." },
        blocks: [
          { t: 'p', text: "He went up and stood on the top step, to one side of the doors, out of the traffic. She would see him from the corner. He wanted that. She ought to have the whole length of the walk to turn round in, if turning round was what she wanted to do." }
        ] },
      { tag: 'Out of the way', text: "Wait on the low wall by the bike rack.",
        fx: { log: "Mon Apr 19. Waited for Kelsey on the low wall by the bike rack outside her building." },
        blocks: [
          { t: 'p', text: "He sat down on the low wall by the bike rack at the foot of the steps. From the corner she would see a boy on a wall; she would know which boy by the time she reached the rack. That gave her forty yards to turn round in, if turning round was what she wanted to do. When he saw her he got up and went to the top of the steps, to one side of the doors, so that he was not standing between her and her building." }
        ] }
    ] },
    { t: 'p', text: "She came up the walk at 9:46, alone." },
    { t: 'p', text: "She had on the gray Teter volleyball T-shirt and jeans, with her backpack on one shoulder and her hair up. She had seen him from the corner. He knew because nothing changed. She did not slow down and she did not hurry. She came on at the pace of a girl going to class, with her eyes on him the whole way, and he had eight days of things to say and watched every one of them leave." },
    { t: 'p', text: "She stopped two steps below him. She looked at the doors, and at him. Then she came up the last two, turned round, and sat down on the top step with her bag between her feet. She was not going to stand there for it." },
    { t: 'p', text: "“I’ve got a ten-ten,” Kelsey said. “So.”" },
    { t: 'set', fx: { flag: { kelseySteps: true } } },
    { t: 'p', text: "He did not sit. There was no place to sit that was not next to her. He went down one step, so that he was not standing over her, and stood with his hands open." },
    { t: 'choice', id: 's4e10c1_first', style: 'dialogue', prompt: "*She has given him until ten-ten.*", options: [
      { tag: 'Plain', text: "“I’m not here to ask you for anything.”",
        fx: { flag: { s4e10First: 'nothing' }, log: "Mon Apr 19, the steps of her building. The first thing I told Kelsey was that I wasn't there to ask her for anything." },
        blocks: [
          { t: 'p', text: "“I’m not here to ask you for anything,” he said." },
          { t: 'p', text: "“Okay.” She pulled a thread off the knee of her jeans and let it go. “That’s good. I’m out.”" }
        ] },
      { tag: 'Truth', text: "“Dani told me to come.”",
        fx: { flag: { s4e10First: 'dani' }, log: "Mon Apr 19, the steps of her building. The first thing I told Kelsey was that Dani told me to come." },
        blocks: [
          { t: 'p', text: "“Dani told me to come,” he said." },
          { t: 'p', text: "Her eyebrows went up a little. He did not say when Dani had told him, or where, and she did not ask. “Huh,” Kelsey said. “So it took somebody telling you.” She pulled a thread off the knee of her jeans and let it go. “Okay. Go.”" }
        ] },
      { tag: 'Straight in', text: "“They’re not listening to me, Kels.”",
        fx: { flag: { s4e10First: 'houses' }, log: "Mon Apr 19, the steps of her building. The first thing I told Kelsey was that the houses weren't listening to me." },
        blocks: [
          { t: 'p', text: "“They’re not listening to me, Kels,” he said." },
          { t: 'p', text: "“Who.”" },
          { t: 'p', text: "“The houses.”" },
          { t: 'p', text: "“Oh.” She pulled a thread off the knee of her jeans and let it go. “Yeah. They don’t do that. I asked mine on Saturday. I got half.”" }
        ] }
    ] },
    { t: 'p', text: "He told her what he had come to tell her. He had put it in order on the walk over, and he said it in that order." },
    { t: 'p', text: "“I know what’s happening to you on that row. The group. What the other two houses are calling your house. The exchanges. I’ve been trying to stop it since the day it started, and Third Street won’t take it from me.”" },
    { t: 'choice', id: 's4e10c2_tried', style: 'dialogue', prompt: "*How he makes the case.*", options: [
      { tag: 'Own it', text: "“It’s on me. I know what they’re doing to you.”",
        fx: { flag: { s4e10Case: 'onme', omittedCaroline: true }, log: "Mon Apr 19, the steps. I told Kelsey what the houses were doing to her was on me." },
        blocks: [
          { t: 'p', text: "“It’s on me,” he said. “All of it. I know what they’re doing to you, and I know whose fault it is that there’s anything to do it about. I’m not going to stand across the street while it happens. I’ve told Kappa Rho. I’ve told Zeta. I’ve told anybody who asked me, to my face or on a web page, that you only said what you saw.”" }
        ] },
      { tag: 'The record', text: "“I’ve told every one of them you only said what you saw.”",
        fx: { flag: { s4e10Case: 'saw', omittedCaroline: true }, log: "Mon Apr 19, the steps. I told Kelsey I'd told every house she only said what she saw." },
        blocks: [
          { t: 'p', text: "“I’ve told every one of them you only said what you saw,” he said. “Kappa Rho. Zeta. Anybody who asked me, to my face or on a web page. You walked in a door and you said what was behind it, and that’s all you ever did. It’s on me that there was anything behind it. I’m not going to stand across the street while they do this to you.”" }
        ] },
      { tag: 'The other half', text: "“Caroline tried to stop it too.”", cond: "false", lockedHint: "He doesn’t say it. He’s not sure why." }
    ] },
    { t: 'p', text: "“You read it wrong, Kels. But you didn’t lie. Not one word. There’s no reason on earth for any of them to come after you, and I’ve said so, and I’m going to go on saying so.”" },
    { t: 'p', text: "He had thought, walking over, that it was a thing she would want to have. He watched her take it, and saw what he had handed her." },
    { t: 'p', text: "“You came all the way over here,” Kelsey said, “to tell me I read it wrong.” She let that stand a second. “*Again.*”" },
    { t: 'p', text: "“I came to tell you—”" },
    { t: 'p', text: "“On my way to *class.* That’s dedication, bud.”" },
    { t: 'p', text: "It was out before she knew it was coming. It was the old voice, a breath of it, and he saw her hear the last word. Her face shut. It was like watching a porch light go off in a house you used to be let into." },
    { t: 'p', text: "A boy went up past them with a longboard under his arm. Wes waited until the door had closed behind him. He had not planned how to say this part. There was only one way to say it." },
    { t: 'p', text: "“I love you,” he said. “That hasn’t stopped. I’m not saying it to get anything. I’m saying it because it’s true and you ought to have it from me and not from somebody on a stairwell.” He kept his eyes on her. “And I have never so much as kissed her. Not once. Not ever.”" },
    { t: 'set', fx: { flag: { stepsLove: true } } },
    { t: 'p', text: "Both of those were true. He believed, standing there in the sun, that two true things ought to count for something." },
    { t: 'p', text: "Kelsey looked at him for a while. She was not crying and she was not going to. She had her forearms on her knees and her hands hanging between them, the way she sat on a bench in a time-out when she was down a set and thinking." },
    { t: 'p', text: "“Okay,” she said. “Can I tell you about my week? Since you told me about yours.”" },
    { t: 'p', text: "He said nothing." },
    { t: 'p', text: "“Wednesday. I’m on the stairs at the house, I’ve got a laundry basket, and Tori comes down past me, and she’s laughing. She says, did you hear. A fountain. A Sig Theta. Two o’clock in the morning. My *Big* told me, Wes. She thought it was *funny.* She thought I’d think it was funny, because we were all supposed to be mad at you together, and that was a thing to be mad at.” She nodded slowly. “So I laughed. I did a laugh. I carried my basket down and I folded everything in it. Even the socks. I don’t fold socks.”" },
    { t: 'p', text: "“Saturday. Breakfast. Somebody’s boyfriend’s roommate was on y’all’s bus to Brown County. So now I know about a history major. I know she argued with your whole house about Napoleon, and they *loved* her, apparently. Everybody made real sure I knew that part. They *loved* her.” She held up two fingers without looking at them. “And then Saturday night. I’m on the chapter-room floor. I’ve got a paintbrush in my hand, I’m painting a bedsheet for a *bike race,* I’m doing the zeros in 500. And Shayna’s got her phone out, and she goes real quiet, and then she reads it to me anyway, because she’s my friend. Kappa Rho’s formal. Indianapolis. On a Kappa Rho girl’s arm.” The third finger. “*Her* house, Wes. You wore a blazer.”" },
    { t: 'p', text: "She looked at the three fingers. Then she put the hand down. Three was all she had." },
    { t: 'p', text: "He had four, and the fourth had been last night, in a bed on the fifth floor of his own building that still had his mother’s sheets on it." },
    { t: 'p', text: "“You said it to me in a parking lot,” Kelsey said. “What you just said. In your socks. You yelled it. That was Sunday. You were in a fountain by Tuesday.”" },
    { t: 'p', text: "“Kels—”" },
    { t: 'p', text: "“I’m not asking how could you. I don’t care how could you. I’m telling you what it was like.” Her voice stayed level, and he could see what it cost her to keep it there. “I had to stand in a kitchen. Three times. With people watching my face to see what it was gonna do. And I had to not let it do anything, because if it did anything, that was gonna be the next thing they told somebody. I had to find out who I’d been to you by how fast you got over it. From my own sisters. In my own house. In one week.” She breathed. “And then you come stand on my steps and say *I love you,* like it’s something I’m supposed to put next to that.”" },
    { t: 'p', text: "A girl coming down the steps had slowed. She looked at Kelsey’s face, and at his, and went on." },
    { t: 'p', text: "“I went and sat with Dani Castellano for four hours on Saturday,” Kelsey said. “I signed her binder. You know what she told me? Same thing she told you. That she was right to protect herself. She said you *agreed* with her. In January. She said you looked right at her and said so.”" },
    { t: 'p', text: "He had. It was in a drawer on the fifth floor in red ink." },
    { t: 'p', text: "“So I’m just doing what you said was right,” Kelsey said. “I’m protecting myself. I thought you’d be for it.”" },
    { t: 'p', text: "That was when it went. He had not felt it coming. For eight days, on a creek bench and a bus and a ballroom floor, he had held everything she did as hers to do. Now he was standing below her on a public stair with his hands open, and something in his chest went very quiet and very clear. When he spoke he could hear that the contractions had gone out of his voice." },
    { t: 'p', text: "“I came after you,” he said. “I would like that on the record, since we are keeping one. Down four flights, in my socks. Across a parking lot. I went to your house that same afternoon, and I stood on the walk while nine girls on your porch watched Lindsay send me home.”" },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "“I wrote to you. I called you. You blocked me. You made certain that I could not explain, and could not apologize, and could not so much as find out whether you were all right.”" },
    { t: 'p', text: "He was not loud. He was quieter than he had been a minute before. The girl with the index cards had stopped four steps down to tie a shoe that did not need tying." },
    { t: 'p', text: "“I was not with anyone while I was with you. Not once. Not a text. You know that, and it is the one thing in all of this that nobody on that row has taken from you. And you ended it. Twice. You ended it, and you made certain I could not reach you, and I was *miserable,* Kelsey. I did not eat for three days. And now you would like to grade what I did with it.” He heard his own voice, level and formal. “You do not get to throw someone away and then be hurt by where he lands.”" },
    { t: 'p', text: "He loved her while he said it. It was the same wound it had always been, and he was only standing on the other side of it." },
    { t: 'p', text: "Kelsey did not back up. She had three brothers. She tipped her head a little, the way she did before a serve she knew where she was putting." },
    { t: 'p', text: "“You want to do *lists?*” she said. “Okay. I’ve got one thing on mine. I asked you one thing. On my floor. Lindsay’s question, the only one she let me have. And you looked right at me.” She said it slowly and exactly, and she did not do his voice. She did not need to. “*‘If I’d wanted to be with Caroline like that, I would be. I wouldn’t be with you.’*”" },
    { t: 'p', text: "She had it word for word. So did he." },
    { t: 'p', text: "“And I said, ‘You’d *be* there.’ I was so happy. I cried, I was so happy, you watched me. And then I walked into your room on a Sunday morning and there she was, on your bed, in your *quarter-zip.* So you were there. So don’t tell me what you didn’t do while you were with me. You *lied* to me while you were with me. To my face. On my rug.”" },
    { t: 'set', fx: { flag: { kelseyUsedLie: true } } },
    { t: 'choice', id: 's4e10c3_lie', style: 'dialogue', prompt: "*She has had the sentence for three weeks.*", options: [
      { tag: 'Silence', text: "Say nothing.",
        fx: { flag: { s4e10Lie: 'silent' }, log: "Mon Apr 19, the steps. Kelsey quoted my own sentence back to me and said it was a lie. I didn't answer." },
        blocks: [
          { t: 'p', text: "He did not answer." },
          { t: 'p', text: "She waited for it. She gave him a fair amount of time, more than he had earned. A door opened and shut above them. He stood there with his jaw set and nothing came, because every sentence he owned on the subject was either the one she had just quoted or the one underneath it." },
          { t: 'p', text: "“Yeah,” Kelsey said quietly. “See, that’s an answer, too.”" }
        ] },
      { tag: 'True', text: "“I was with you. Every day I was with you.”",
        fx: { flag: { s4e10Lie: 'withyou' }, log: "Mon Apr 19, the steps. Kelsey quoted my own sentence back to me and said it was a lie. I told her I was with her, every day." },
        blocks: [
          { t: 'p', text: "“I was with you,” he said. “Every day I was with you. That is not a thing I said. That is where I was.”" },
          { t: 'p', text: "“I know where you *were,*” Kelsey said. “I was there, too. I’m not asking where you were. I’m asking about the sentence.”" },
          { t: 'p', text: "He did not give her anything about the sentence." }
        ] },
      { tag: 'True', text: "“Saturday was a phone call from somebody who needed a ride.”",
        fx: { flag: { s4e10Lie: 'ride' }, log: "Mon Apr 19, the steps. Kelsey quoted my own sentence back to me and said it was a lie. I told her Saturday was somebody who needed a ride." },
        blocks: [
          { t: 'p', text: "“Saturday was a phone call from somebody who needed a ride,” he said. “That is all Saturday was. I went and I got her and I sat in a chair.”" },
          { t: 'p', text: "“I didn’t ask you about Saturday,” Kelsey said. “I’ve heard Saturday. I asked you about a Monday. On my floor.”" },
          { t: 'p', text: "He did not give her anything about the Monday." }
        ] }
    ] },
    { t: 'p', text: "She was right, and there was nobody on those steps he could say it to." },
    { t: 'p', text: "The anger changed then. Until that moment it had been about a block and a porch and three days without food, and he could have defended every item on it. Now it was something lower and worse. The one person he could not admit it to had read him correctly, and he had nowhere to put that, so it went into the rest." },
    { t: 'p', text: "“I was miserable,” he said. “You may think what you like of the sentence. I was miserable without you, and that I will not have taken from me.”" },
    { t: 'p', text: "“I know you were,” Kelsey said. “I’m not saying you weren’t. Everybody made real sure I knew that part, too.” She shook her head. “You were miserable because you weren’t with Caroline. Not because you weren’t with me.”" },
    { t: 'p', text: "The formal voice went out of him all at once. What came instead was closer to pleading, and he let it be, because he thought that this one thing, at least, he could prove." },
    { t: 'p', text: "“I’ve been with Caroline all week, Kels. She’s sat next to me, or she’s been on the phone, mostly not saying anything besides checking if I’ve been eating or sleeping. I don’t know how many times I have to tell you it’s not what you think it is. I wasn’t with Caroline at your formal, and it was one of the best nights I’ve ever had. So stop with Caroline. Please.”" },
    { t: 'p', text: "Kelsey stared at him, hard, with her eyes very blue and completely dry. It lasted long enough that he heard a bus go by on Third Street and brake at the corner." },
    { t: 'p', text: "“It’s honestly pathetic, Wes,” she said." },
    { t: 'p', text: "She said it sitting down, looking up at him, in her ordinary voice." },
    { t: 'p', text: "“And it was cruel to me. And it was cruel to Dani. And it’s cruel to you, even if you deserve some of it for your part.”" },
    { t: 'p', text: "*Cruel to Dani* landed on pale-blue sheets, eight hours old. She did not know that. His jaw had set, and he could feel it in his back teeth." },
    { t: 'p', text: "“You pine after her like a dog. You follow her around. When she calls, you answer. When she beckons, you come.”" },
    { t: 'p', text: "*When she calls, you answer* had a Saturday in it. It had a chair pushed back from a table a block off Kirkwood, with her mother’s hand on hers, and she knew he knew that. His breath had gone short and high, and he could not get it lower. His right hand had closed at his side." },
    { t: 'p', text: "“And yet she’s with Reid. Not you. So no, I don’t think *something* happened, Wes. That’s the whole point. You’re like her little backup boyfriend, except you don’t get to be with her. You just get to watch. And then take it out on some other girl, who doesn’t realize she’s *your* backup.”" },
    { t: 'p', text: "Somebody on the walk below had slowed down and then stopped. The pulse was going in his neck and in his left wrist under the watchband, and the hand at his side was shut so tight that the old knuckle ached." },
    { t: 'p', text: "“So yeah,” Kelsey said. “I’m not doing that. We’re done. We’re staying done.”" },
    { t: 'p', text: "He had never in his life been this angry at someone he loved. It was nowhere near the stairs in November. That had been cold and had had a job to do. This had no job. He could not move it and he could not put it down. And then it was in his mouth." },
    { t: 'choice', id: 's4e10c4_shout', style: 'dialogue', prompt: "*It comes out of him.*", options: [
      { tag: 'Shout', text: "“You *threw* me away.”",
        fx: { flag: { s4e10Shout: 'threw', shoutedOnce: true }, log: "Mon Apr 19, the steps of the Education building. I shouted at Kelsey, once, in front of people: that she threw me away." },
        blocks: [
          { t: 'p', text: "“You *threw* me *away!*”" }
        ] },
      { tag: 'Shout', text: "“I came *after* you.”",
        fx: { flag: { s4e10Shout: 'after', shoutedOnce: true }, log: "Mon Apr 19, the steps of the Education building. I shouted at Kelsey, once, in front of people: that I came after her." },
        blocks: [
          { t: 'p', text: "“I came *after* you!”" }
        ] },
      { tag: 'Shout', text: "“You don’t get to do both!”",
        fx: { flag: { s4e10Shout: 'both', shoutedOnce: true }, log: "Mon Apr 19, the steps of the Education building. I shouted at Kelsey, once, in front of people: that she didn't get to do both." },
        blocks: [
          { t: 'p', text: "“You don’t get to do *both!*”" }
        ] }
    ] },
    { t: 'p', text: "It was short, and it was the loudest sound on Rose Avenue." },
    { t: 'p', text: "A boy coming up the steps with a coffee stopped dead with one foot on the next tread. Two girls on the walk turned round. The shout went up against the front of the building and came back off the stone a quarter of a second late, and he heard it as they were hearing it: a man’s voice, at full size, aimed at a girl sitting down." },
    { t: 'p', text: "In the lot he had been loud after her. This was at her." },
    { t: 'p', text: "He had not moved. He was certain of that; he went over it the way he went over a proof. He was on the same step. He had not come up it, and his fist was shut at his side and had not left his side. Then his right hand was on his left wrist, over the watch, and he was holding it as if it were someone else’s arm." },
    { t: 'if', cond: "(s['wes.temper'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'wes.temper': 1 } } } ] },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'p', text: "Kelsey’s eyes widened." },
    { t: 'p', text: "It was fear, and it was real. He was close enough to see it arrive. She knew the outline of a night two springs ago, because he had told her himself, in his own words, so that she would never have to hear it from anyone else. He saw her remember it. It was there for one second." },
    { t: 'p', text: "Then it was gone. Something cooler was where it had been, something settled, the look of a person who has turned over the last card and found the one she expected." },
    { t: 'p', text: "She picked up her bag. She stood, and put the strap on her shoulder, and she was a step above him and looked at him from there." },
    { t: 'p', text: "“Yeah,” Kelsey said." },
    { t: 'p', text: "She pulled her ponytail through the strap." },
    { t: 'p', text: "“That’s what I thought.”" },
    { t: 'p', text: "She turned and went in. The boy with the coffee had got to the doors ahead of her, and he held one open, and she went through it without a word to him or to the door." },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) >= 3", then: [ { t: 'set', fx: { stat: { 'kelsey.bond': -3 } } } ], else: [ { t: 'set', fx: { setStat: { 'kelsey.bond': 0 } } } ] },
    { t: 'set', fx: { setStat: { 'kelsey.after': 5 }, flag: { kelseyFinal: true } } },
    { t: 'p', text: "He stood there. After a moment the steps began to move again around him. The girl with the index cards went by with her eyes down. The two on the walk had their heads together. One of them had a phone out, and he did not blame her." },
    { t: 'p', text: "He was not thinking about what Kelsey had said. That would come, all of it, in order; he could feel it waiting. He was thinking about one second. He had made a girl who thanked rice cookers look at him as you look at a dog you are no longer sure of. She had been right to. Then she had got over it, in front of him, without his help. He would rather she had cried." },
    { t: 'p', text: "He took the hand off his wrist to see the time, and put it back. 10:09. He had a class at 11:15. He was not going to it." }
  ],
  next: 'twice'
});
