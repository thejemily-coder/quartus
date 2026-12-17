// S6E07 banner_night — "Banner Night" — TIER-1 ★ (sc 5; Group C; target ~2,100). Sun Oct 10, 2010, 8:50 AM – 6:40 PM.
// His room (the album); CUTAWAY: CAROLINE (exterior; 9:30 AM, Kappa Rho dining room; the hum; Kasia looks up; Bernie "Huh."); 2 PM the family call
// (Ellen's phone; Teddy "Two fifty-seven." = 264 on Oct 3 minus 7; m4 the review; Nora in the background: Tuesday, "it has a form"; Jim, Homecoming,
// "How's the accounting?" / "Fine," and the clause he did not say); 4 PM Tack (s6TackTruth credit: "You still doin' things before I tell you to?";
// "Don't get ahead of your blocking."; Friday alone; Kaylee has a thing at school; Brandi is sending a jar for Wes's mother); 6:10 PM Reid on the
// Lambda Nu porch (the banner clip, his father's hat, Sean named only; the Hawks lost after and Reid has decided that part did not happen);
// m5 plate (s6EyeOnHer joke pays: "Well, intern."); m6 the radar line (reid.radar +1 < 15, fixed, on the question); she comes down in a different coat.
// Choices: s6e07m3_photos (like | not) -> s6BannerLike; s6e07m4_review (fair | funny | dad) -> s6e7Review; s6e07m5_plate (true | dry) -> s6e7Plate;
// s6e07m6_mood (paper | turn | shrug) -> s6ReidMood. Story flags: s6Hum, s6ReidBack.
// Knowledge: Reid did NOT hear her hum in a car (he flew; he drove the Range Rover back from Indianapolis); he heard it on the phone, on hold, this
// morning. Jim/Tack: no assumption that Jim has met Tack; the jar is "for your mama", carried at Thanksgiving. Nobody at home is told "teach".
// NEVER: Reid suspicious, foolish or cruel; Reid asking where she was Saturday; Wes lying (every option true or silent); Sean characterized;
// the song named in the cutaway; Caroline's interior; Kasia speaking in the cutaway; Tack asking who; a "friends" joke; Bernie knowing anything.
PART('banner_night', {
  title: "Banner Night",
  location: "Bloomington · Phi Lambda Nu, the third-floor front and the porches",
  time: 'Sun Oct 10, 2010 · 8:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He slept. He woke at ten to nine on his back with one arm over his eyes, and for a few seconds he did not know what day it was, only that something had gone right in it. Then he knew which thing." },
    { t: 'p', text: "The phone was on the sill by the Hamilton. The first thing on it was the album." },
    { t: 'p', text: "Fourteen photographs. A banner going up into the dark of an arena, small and bright and very far away, with a spotlight on it. A hat, red, with a black logo on the front, on a man in his fifties who was crying a little and did not care who saw it. Two brothers in matching red sweaters with their arms around each other’s necks, one of them Reid and one of them a man Wes had never met. A hot dog, held up to the lens like a trophy. The caption ran under all of it, as it had at nine o’clock the night before, with her name in the middle." },
    { t: 'p', text: "*missing Caroline Whitlock, at home in Bloomington, working.*" },
    { t: 'p', text: "It was true, as far as it went. She was at home in Bloomington. Today she would work. Underneath, thirty-one people had already liked it, most of them Zetas and most of them before midnight, while she had been on a state road with her shoes off." },
    { t: 'choice', id: 's6e07m3_photos', style: 'action', prompt: "Fourteen photographs of a banner, and her name in the caption.", options: [
      { tag: 'Like it', text: "Like it. He would have, any other week.",
        fx: { flag: { s6BannerLike: 'like' }, log: "Sun Oct 10, morning. I liked Reid's banner album from Chicago." },
        blocks: [
          { t: 'p', text: "He pressed the thumb. It went blue. He would have done it on any other Sunday of the fall without thinking about it, and so he did it, and thought about it." },
          { t: 'p', text: "The phone buzzed in his hand before he had set it down." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Reid', items: [
            { from: 'Reid', text: "BROTHER K. did she eat.", time: 'Sun 8:52 AM' }
          ] },
          { t: 'p', text: "He did not answer it. He put the phone face down on the sill and lay back and looked at the ceiling, which had nothing on it." }
        ] },
      { tag: 'Leave it', text: "Leave it. Put the phone down.",
        fx: { flag: { s6BannerLike: 'not' }, log: "Sun Oct 10, morning. I looked at Reid's banner album and didn't like it." },
        blocks: [
          { t: 'p', text: "He put the phone face down on the sill. The thumb stayed gray under the photographs, and it would stay gray all day. Nobody would notice. Reid did not count likes. Reid counted people, in rooms, and was glad of every one." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "9:30 AM · Kappa Rho, the dining room" },
    { t: 'p', text: "Sunday breakfast at Kappa Rho was the one meal in the week that nobody dressed for. Eleven sisters at the long table in sweatpants and their fathers’ old sweaters. A cereal box was propped open in the middle like a centerpiece. Bernie Travers had it turned around and was reading the back of it aloud, the nutrition panel, in the tone of a woman reading a will." },
    { t: 'p', text: "“Riboflavin,” Bernie said. “Twenty-five percent.”" },
    { t: 'p', text: "Caroline sat at the end nearest the window. She had toast, two slices, and the *Times* Week in Review folded in quarters beside her plate, and a pencil. Her hair was pinned. There was nothing on her face but the window light. She read, and marked a sentence, and ate her toast. She ate all of the first slice, and then all of the second, crust included, while she read." },
    { t: 'p', text: "Kasia Kowalczyk was three seats down on the other side with coffee and a sketchbook she was not drawing in." },
    { t: 'p', text: "Caroline reached across for the marmalade. As she reached, she hummed. It was two bars, low, under her breath, something slow with a long note in the middle of it. A sister at the far end who had been a bridesmaid in August turned her head slightly, as people do when they hear a tune they know from a dance floor. Then she turned it back." },
    { t: 'p', text: "Kasia looked up." },
    { t: 'p', text: "Caroline stopped. She did it cleanly, in the middle of the second bar, and took the marmalade, and opened it. Kasia did not look down again at once. She looked at Caroline for the length of time it took to spread one piece of toast. Then she looked at her sketchbook." },
    { t: 'p', text: "“Has anyone seen the business section,” Caroline said, to the table in general." },
    { t: 'p', text: "Natalie passed it down without looking up." },
    { t: 'p', text: "“You’re in a mood,” Bernie said, over the cereal box." },
    { t: 'p', text: "“I am in a newspaper.”" },
    { t: 'p', text: "“Huh,” said Bernie, and went back to the riboflavin." },
    { t: 'set', fx: { flag: { s6Hum: true } } },
    { t: 'card', kind: 'time', text: "2:00 PM · the third floor" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "mom · incoming call", time: 'Sun 2:00 PM' }
    ] },
    { t: 'p', text: "His mother had a minute and a half. She asked whether he was eating, and he told her what, and she asked whether he had slept, in the voice she had used for that question every Sunday since August." },
    { t: 'p', text: "“Eight hours,” he said." },
    { t: 'p', text: "“Two weeks running.” He could hear her writing something on the pad by the phone. “I’m not saying anything. I’m only taking notes.” Then the kitchen extension clicked, and she said, “Here he is,” in the voice of a woman handing over the floor." },
    { t: 'p', text: "“Two fifty-seven,” said Teddy." },
    { t: 'p', text: "“Hello, Teddy.”" },
    { t: 'p', text: "“Hello. Two fifty-seven. One item. You owe me a review of *The Social Network*. It’s been two Sundays. I gave you general terms. You can have it in one sentence, because I’ve stopped expecting a page.”" },
    { t: 'choice', id: 's6e07m4_review', style: 'dialogue', prompt: "Teddy, twelve, with a pencil out, waiting for one sentence.", options: [
      { tag: 'Fair', text: "“It’s about a guy who builds the biggest website in the world and has nobody to show it to.”",
        fx: { flag: { s6e7Review: 'fair' }, log: "Sun Oct 10, the family call. I gave Teddy his review of The Social Network: a guy who builds the biggest website in the world and has nobody to show it to." },
        blocks: [
          { t: 'p', text: "“It’s about a guy who builds the biggest website in the world,” Wes said, “and has nobody to show it to.”" },
          { t: 'p', text: "The pencil stopped. There was a short silence in Carmel, the kind Teddy made when something had been more than he had asked for." },
          { t: 'p', text: "“That’s sad,” Teddy said. “That’s allowed. Ruling: fair. I’m keeping it.”" }
        ] },
      { tag: 'Funny', text: "“Two hours of people suing each other in rooms with very nice chairs. The rowing is the best part.”",
        fx: { flag: { s6e7Review: 'funny' }, log: "Sun Oct 10, the family call. I gave Teddy his review of The Social Network: people suing each other in nice chairs, and the rowing is the best part." },
        blocks: [
          { t: 'p', text: "“Two hours of people suing each other in rooms with very nice chairs,” Wes said. “The rowing is the best part.”" },
          { t: 'p', text: "“There’s *rowing*?” Teddy said. “Nobody said there was rowing.” The pencil went fast. “Ruling: funny, and incomplete. I’m going to need the rowing separately.”" }
        ] },
      { tag: 'Dad-proof', text: "“It’s a film about the importance of getting things in writing.”",
        fx: { flag: { s6e7Review: 'dad' }, log: "Sun Oct 10, the family call. I gave Teddy a review of The Social Network that Dad could hear: it's about getting things in writing." },
        blocks: [
          { t: 'p', text: "“It’s a film,” Wes said, “about the importance of getting things in writing.”" },
          { t: 'p', text: "There was a pause. Teddy breathed through his nose." },
          { t: 'p', text: "“That’s a sentence you said so Dad could hear it,” he said. “I know because he just said *Hm* from the other room. Ruling: true, and evasive. You can go.”" }
        ] }
    ] },
    { t: 'p', text: "Down a hall behind Teddy a door opened, and Nora’s voice came along it without its owner. “Tell him Tuesday,” she said. “Tell him it’s official. It has a form.” The door shut." },
    { t: 'p', text: "“Nora says Tuesday,” said Teddy. “She says it’s official and has a form. She won’t tell me what. I’m going to find out by Tuesday anyway, by the usual methods.”" },
    { t: 'p', text: "His father came on last, with about thirty seconds. He had the paper in front of him. Wes could hear it." },
    { t: 'p', text: "“Ohio State,” Jim Kincaid said." },
    { t: 'p', text: "“I didn’t watch it.”" },
    { t: 'p', text: "“Nobody should have. Homecoming’s Saturday. Arkansas State.”" },
    { t: 'p', text: "“Should be a win.”" },
    { t: 'p', text: "“Should be.” A page turned in Carmel. “How’s the accounting?”" },
    { t: 'p', text: "“Fine,” Wes said." },
    { t: 'p', text: "“Hm.”" },
    { t: 'p', text: "He heard himself say it. It was the same word as last Sunday and every Sunday since August. Fifteen hours ago, in a car on a dark state road, he had said the true thing out loud, to her, and she had heard all of it. Into the telephone to Carmel he said *Fine*, and his father said *Hm*, and his mother came back on and told him she loved him and to get some sleep tonight, and he said he would try." },
    { t: 'card', kind: 'time', text: "4:00 PM · the back steps" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 4:00 PM' }
    ] },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Friday,” Tack said. He was outside. Wes could hear a road. “I’m comin’ up by myself. Kaylee’s got a thing at school, they’re all bein’ vegetables, she’s a carrot. I offered to drive back for it and got told a carrot don’t need a audience. So it’s me and the truck.”" },
    { t: 'p', text: "“The couch is ready.”" },
    { t: 'p', text: "“The couch is always ready. That couch has been ready since Clinton.” A truck went by on Tack’s end. “Brandi’s sendin’ a jar. For your mama. I don’t know your mama and neither does Brandi, and I said so, and she said a jar don’t care. So there’s a jar. You’ll carry it up at Thanksgiving and say it’s from Clarksville.”" },
    { t: 'p', text: "“I’ll carry it.”" },
    { t: 'p', text: "Tack was quiet for a second. Then he said, in a voice that had a little bit of the porch in it:" },
    { t: 'p', text: "“You still doin’ things before I tell you to?”" },
    { t: 'p', text: "“One or two.”" },
    { t: 'p', text: "“Well,” Tack said. “Don’t get ahead of your blocking.”" },
    { t: 'p', text: "Wes sat on the step with the phone against his ear and did not answer that, because it did not need answering, and because he had been a catcher for nine years and knew exactly what it meant. You came out of the crouch when the ball was there. Not before. A catcher who came up early dropped the strike he had already been given." },
    { t: 'p', text: "“How’s livin’ with it?” Tack said." },
    { t: 'p', text: "“She’s still thinking,” Wes said. “Ask me next Sunday.”" },
    { t: 'p', text: "“I’ll ask you Friday. I’ll be standin’ in your yard.” A shell cracked. Tack did not ask who. He had not asked last week, and he would not ask in the yard. “Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'card', kind: 'time', text: "6:10 PM · the front porch" },
    { t: 'p', text: "The Range Rover came down Jordan a little after six with the windows down and the garment bag still hanging in the back, the dry cleaner’s tag swinging. It stopped in front of Lambda Nu with two wheels on the curb, which was how Reid Halloran parked when he had something to show somebody." },
    { t: 'p', text: "He came up the walk in the red sweater. He had driven down from Indianapolis in it. He had his iPhone out already, held sideways, and his thumb on the screen." },
    { t: 'p', text: "“Brother K. Sit. Don’t talk. You promised.”" },
    { t: 'p', text: "Wes had promised. He sat on the porch rail, and Reid sat beside him close enough that their shoulders touched, and held the phone between them, and pressed play." },
    { t: 'p', text: "It was the banner. It went up for a long time. The phone had been held high over a crowd and it shook, and the sound was mostly roaring, and somewhere in the roar Reid’s father was shouting a name, and a man close to the phone was yelling something the phone had not caught. “That’s Sean,” Reid said, delighted, pointing at a blur. “He’s saying something. I don’t know what. Doesn’t matter. Look at my dad. *Look* at him.” The lens swung to a man in a red hat with the tears standing on his face and both fists up. “He wore that hat to *work*. To a closing. With the bank.”" },
    { t: 'p', text: "The banner reached the rafters. The roaring went on. Reid narrated over all of it, every second, the way a man narrates a home movie of a day he has decided will be the best of his life. The Blackhawks had lost the game afterward, to Detroit. Reid did not mention it. Somewhere between the airport and Bloomington he had decided that part had not happened, and it had not." },
    { t: 'p', text: "When the clip ended he pressed play again on the last thirty seconds, so Wes could see his father once more." },
    { t: 'p', text: "Then he put the phone in his pocket, and turned on the rail, and grinned." },
    { t: 'if', cond: "f.s6BannerLike === 'like'", then: [
      { t: 'p', text: "“Well, intern,” Reid said. “You never wrote me back. Did she eat? Show me the plate.”" }
    ], else: [
      { t: 'p', text: "“Well, intern,” Reid said. “Did she eat? Show me the plate.”" }
    ] },
    { t: 'choice', id: 's6e07m5_plate', style: 'dialogue', prompt: "He asked you to watch her plate. You did see one.", options: [
      { tag: 'True', text: "“She ate. A whole plate. I watched.”",
        fx: { flag: { s6e7Plate: 'true' }, log: "Sun Oct 10, the porch. Reid asked if she ate. I told him she ate a whole plate and I watched." },
        blocks: [
          { t: 'p', text: "“She ate,” Wes said. “A whole plate. I watched.”" },
          { t: 'p', text: "It was the truth. It had been a plate and a half, and the half had been his, and she had looked down at the end of a sentence and found it empty and seemed surprised. He did not say where." },
          { t: 'p', text: "Reid knocked twice on the porch rail with his knuckles. “That’s my guy.”" }
        ] },
      { tag: 'Dry', text: "“I saw a plate. It was empty. I’m counting that.”",
        fx: { flag: { s6e7Plate: 'dry' }, log: "Sun Oct 10, the porch. Reid asked if she ate. I told him I saw an empty plate and was counting it." },
        blocks: [
          { t: 'p', text: "“I saw a plate,” Wes said. “It was empty. I’m counting that.”" },
          { t: 'p', text: "Reid laughed and pointed at him. “*Counting* it. You’re a lawyer. You’re worse than her.” He was pleased. He had given a man a job and the man had come back with a report, and he did not need to see the plate." }
        ] }
    ] },
    { t: 'p', text: "Reid leaned back against the porch post and stretched his legs out across the boards, the way he did on any porch on the row, as if he had been born on it." },
    { t: 'p', text: "“She’s in a mood,” he said. “A good one. I called her from the airport this morning and she put the phone down to get the door, and I could hear her across the room. She was *humming*. Care doesn’t hum. Care *corrects*.” He shook his head, smiling at the street. “I leave town for two days and she perks up. Should I be offended?”" },
    { t: 'p', text: "He was not offended. He was delighted with her. He had noticed something, and he liked having noticed it, and he held it up to Wes the way he had held up the banner." },
    { t: 'if', cond: "(s['reid.radar'] || 0) < 15", then: [ { t: 'set', fx: { stat: { 'reid.radar': 1 } } } ] },
    { t: 'choice', id: 's6e07m6_mood', style: 'dialogue', prompt: "“I leave town for two days and she perks up. Should I be offended?”", options: [
      { tag: 'The paper', text: "“She filed something she liked.”",
        fx: { flag: { s6ReidMood: 'paper' }, log: "Sun Oct 10, the porch. Reid asked why Caroline was in a good mood while he was away. I said she filed something she liked." },
        blocks: [
          { t: 'p', text: "“She filed something she liked,” Wes said." },
          { t: 'p', text: "He did not know yet that it was true. It had been true since seven minutes past six. He had been told on Saturday, in a car, that she owed the desk a preview by Sunday evening and that she intended to make the working weekend true on the second day." },
          { t: 'p', text: "“It’s always the paper,” Reid said, comfortably. “I’m dating a newspaper. I knew that going in.”" }
        ] },
      { tag: 'Turn it', text: "“You should bring back better presents.”",
        fx: { flag: { s6ReidMood: 'turn' }, log: "Sun Oct 10, the porch. Reid asked why Caroline was in a good mood while he was away. I told him he should bring back better presents." },
        blocks: [
          { t: 'p', text: "“You should bring back better presents,” Wes said." },
          { t: 'p', text: "Reid reached into the pocket of his jacket, which was over the back of the porch couch, and came out with a puck. It was black and new and had the logo on one face and a gold sticker on the other. He put it in Wes’s hand and closed Wes’s fingers over it." },
          { t: 'p', text: "“For you,” he said. “Nobody asked. I was standing in a hockey arena and I thought, Brother K. gets a puck. A man leaves town, he comes back with a puck. Caroline got the program.”" },
          { t: 'p', text: "The puck was heavier than it looked, and cold from the car. Wes held it." }
        ] },
      { tag: 'Shrug', text: "Shrug.",
        fx: { flag: { s6ReidMood: 'shrug' }, log: "Sun Oct 10, the porch. Reid asked why Caroline was in a good mood while he was away. I shrugged." },
        blocks: [
          { t: 'p', text: "Wes shrugged." },
          { t: 'p', text: "Reid looked at him one beat longer than a shrug needed. He was still smiling. It was not a suspicious look. It was the look of a man who had told a joke and was waiting a second to see whether it had landed, and then decided that it had, and clapped Wes on the shoulder, and stood up." }
        ] }
    ] },
    { t: 'p', text: "“Okay. I’m going to get her. Dinner. She’s going to pretend she doesn’t want to hear about the banner and then she’s going to ask me about the banner.” He went down the steps two at a time and stopped at the bottom and pointed back up at Wes. “Thank you for watching her plate. I mean it. Nobody else would have done that.”" },
    { t: 'set', fx: { flag: { s6ReidBack: true } } },
    { t: 'p', text: "From the porch Wes watched the Range Rover go up Jordan and stop at the Kappa Rho curb. After a minute she came down the front steps. She had on a navy coat, a short one, buttoned, with her hair pinned and a bag on her shoulder, and she got in on her own side and the door shut on her and the car pulled away up the row." },
    { t: 'p', text: "Twenty-four hours earlier, at this hour, she had been at a table under a dome sixty miles south with the camel coat over the back of her chair, eating his half of the fries." }
  ],
  next: 'pledge_test'
});
